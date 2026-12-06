package com.db3k.blogapp.theme

import android.content.res.Configuration
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.LocalContext

@Composable
fun BlogAppTheme(content: @Composable () -> Unit) {
    val uiMode = LocalContext.current.resources.configuration.uiMode
    val isDark = (uiMode and Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES
    val colorScheme = if (isDark) DarkBlogColors else LightBlogColors
    MaterialTheme(colorScheme = colorScheme, content = content)
}
