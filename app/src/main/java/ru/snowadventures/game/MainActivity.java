package ru.snowadventures.game;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebChromeClient;
import android.graphics.Color;
public class MainActivity extends Activity {
    private WebView web;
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
    @Override protected void onPause() {if(web!=null){web.evaluateJavascript("if(typeof stopVoice==='function')stopVoice()",null);web.onPause();}super.onPause();}
    @Override protected void onResume() {super.onResume();if(web!=null)web.onResume();}
    @Override protected void onDestroy() {if(web!=null){web.destroy();web=null;}super.onDestroy();}
}
