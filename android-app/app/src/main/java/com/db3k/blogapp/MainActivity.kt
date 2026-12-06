package com.db3k.blogapp

import android.annotation.SuppressLint
import android.graphics.Bitmap
import android.os.Bundle
import android.view.View
import android.view.ViewGroup
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.compose.setContent
import androidx.compose.ui.platform.ComposeView
import androidx.core.view.WindowCompat
import androidx.swiperefreshlayout.widget.SwipeRefreshLayout
import com.db3k.blogapp.theme.BlogAppTheme

const val BLOG_URL = "https://db3k-blog.pages.dev/"
const val BLOG_HOST = "db3k-blog.pages.dev"

class MainActivity : ComponentActivity() {

    private lateinit var webView: WebView
    private lateinit var swipeRefresh: SwipeRefreshLayout
    private lateinit var composeView: ComposeView

    private var isLoading = false
    private var isOffline = false

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Edge-to-edge: contenuto disegnato su tutta la superficie.
        WindowCompat.setDecorFitsSystemWindows(window, false)

        val root = FrameLayout(this).apply {
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        }

        // --- WebView a tutto schermo ---
        webView = WebView(this).apply {
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
            val s = settings
            s.javaScriptEnabled = true
            s.domStorageEnabled = true
            s.useWideViewPort = true
            s.loadWithOverviewMode = true
            s.setSupportZoom(false)
            s.builtInZoomControls = false
            s.textZoom = 100
            s.javaScriptCanOpenWindowsAutomatically = false
            s.userAgentString =
                "Mozilla/5.0 (Linux; Android 14; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) " +
                "Chrome/120.0.0.0 Mobile Safari/537.36"
        }

        webView.webChromeClient = object : WebChromeClient() {
            override fun onProgressChanged(view: WebView, newProgress: Int) {
                isLoading = newProgress < 100
                refreshOverlay()
            }
        }

        webView.webViewClient = object : WebViewClient() {
            override fun onPageStarted(view: WebView, url: String?, favicon: Bitmap?) {
                isLoading = true
                isOffline = false
                refreshOverlay()
            }

            override fun onPageFinished(view: WebView, url: String?) {
                isLoading = false
                isOffline = false
                refreshOverlay()
                injectResponsivenessScript(view)
            }

            override fun onReceivedError(
                view: WebView,
                request: WebResourceRequest?,
                error: WebResourceError
            ) {
                isLoading = false
                isOffline = true
                refreshOverlay()
            }

            @SuppressLint("ObsoleteSdkInt")
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val url = request.url
                val host = url.host ?: ""
                val isExternal = !host.contains(BLOG_HOST, ignoreCase = true)
                if (isExternal) {
                    val intent = android.content.Intent(android.content.Intent.ACTION_VIEW, url).apply {
                        addFlags(
                            android.content.Intent.FLAG_ACTIVITY_NEW_TASK or
                                android.content.Intent.FLAG_ACTIVITY_CLEAR_TASK
                        )
                    }
                    startActivity(intent)
                    return true
                }
                return false
            }
        }

        // --- SwipeRefreshLayout nativo che avvolge la WebView (pull-to-refresh) ---
        swipeRefresh = SwipeRefreshLayout(this).apply {
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
            setOnRefreshListener {
                isOffline = false
                webView.reload()
            }
        }
        swipeRefresh.addView(webView)

        root.addView(swipeRefresh)

        // --- ComposeView sovrapposto (progress bar + schermata offline) ---
        composeView = ComposeView(this).apply {
            layoutParams = ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            )
        }
        root.addView(composeView)

        setContentView(root)

        // --- BackHandler: tasto Indietro torna alla pagina precedente della WebView ---
        onBackPressedDispatcher.addCallback(object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack()
                } else {
                    finish()
                }
            }
        })

        refreshOverlay()

        // Caricamento iniziale
        webView.loadUrl(BLOG_URL)
    }

    private fun refreshOverlay() {
        composeView.setContent {
            BlogAppTheme {
                BlogOverlay(
                    isLoading = this@MainActivity.isLoading,
                    isOffline = this@MainActivity.isOffline,
                    onRetry = {
                        this@MainActivity.isOffline = false
                        webView.reload()
                    }
                )
            }
        }
    }
}

/**
 * Inietta CSS/JS di sicurezza per forzare la responsività su eventuali elementi rigidi del sito.
 */
@SuppressLint("AddJavascriptInterface")
fun injectResponsivenessScript(webView: WebView) {
    val js = """
        (function() {
            var meta = document.querySelector('meta[name="viewport"]');
            if (!meta) {
                meta = document.createElement('meta');
                meta.name = 'viewport';
                var head = document.getElementsByTagName('head')[0];
                if (head) head.appendChild(meta);
            }
            if (meta) {
                meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
            }
            var style = document.createElement('style');
            style.type = 'text/css';
            style.textContent = `
                html, body {
                    max-width: 100% !important;
                    width: 100% !important;
                    overflow-x: hidden !important;
                    box-sizing: border-box !important;
                }
                img, iframe, embed, object, video, canvas,
                .container, .wrapper, .content, .post, .entry {
                    max-width: 100% !important;
                    width: 100% !important;
                    overflow-x: hidden !important;
                    box-sizing: border-box !important;
                }
            `;
            var head = document.getElementsByTagName('head')[0];
            if (head) head.appendChild(style);
        })();
    """.trimIndent()
    webView.evaluateJavascript(js, null)
}
