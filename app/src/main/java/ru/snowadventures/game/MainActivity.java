package ru.snowadventures.game;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebChromeClient;
import android.graphics.Color;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.webkit.JavascriptInterface;
import java.util.Locale;
import java.util.Set;
public class MainActivity extends Activity {
    private WebView web;
    private TextToSpeech tts;
    private volatile boolean voiceReady = false;
    private volatile boolean paused = false;
    private final class SnowVoiceBridge {
        @JavascriptInterface public boolean speak(String phrase) {
            if (!voiceReady || paused || phrase == null || phrase.length() > 350) return false;
            runOnUiThread(() -> { if (voiceReady && !paused && tts != null) tts.speak(phrase, TextToSpeech.QUEUE_FLUSH, null, "snow"); });
            return true;
        }
        @JavascriptInterface public void stop() { runOnUiThread(() -> { if (tts != null) tts.stop(); }); }
    }
    private void initVoice() {
        tts = new TextToSpeech(this, status -> {
            if (status != TextToSpeech.SUCCESS || tts == null) return;
            try {
                Set<Voice> voices = tts.getVoices();
                Voice selected = null;
                if (voices != null) for (Voice v : voices) {
                    if (v == null || !"ru".equals(v.getLocale().getLanguage()) || v.isNetworkConnectionRequired()) continue;
                    if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                    if (selected == null || v.getQuality() > selected.getQuality()) selected = v;
                }
                if (selected != null && tts.setVoice(selected) == TextToSpeech.SUCCESS) {
                    tts.setSpeechRate(0.86f); tts.setPitch(1.07f); voiceReady = true;
                }
            } catch (Exception ignored) { voiceReady = false; }
        });
    }
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.rgb(104,87,203));
        getWindow().setNavigationBarColor(Color.rgb(104,87,203));
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(233,228,255));
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(new SnowVoiceBridge(), "SnowVoice");
        initVoice();
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) { return true; }
            @Override public boolean shouldOverrideUrlLoading(WebView view, String url) { return true; }
        });
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }
    @Override public void onBackPressed() {
        web.evaluateJavascript("if(typeof mode!=='undefined'&&mode!=='home'){home();true}else{false}", value -> {if("false".equals(value)) super.onBackPressed();});
    }
    @Override protected void onPause() {paused=true;if(tts!=null)tts.stop();if(web!=null){web.evaluateJavascript("if(typeof stopVoice==='function')stopVoice()",null);web.onPause();}super.onPause();}
    @Override protected void onResume() {super.onResume();paused=false;if(web!=null)web.onResume();}
    @Override protected void onDestroy() {voiceReady=false;if(tts!=null){tts.stop();tts.shutdown();tts=null;}if(web!=null){web.destroy();web=null;}super.onDestroy();}
}
