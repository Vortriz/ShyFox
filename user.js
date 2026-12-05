// Enable userChrome.css and userContent.css
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// ShyFox customization toggles (false = default behavior; floating search is active unless disabled = true)
user_pref("shyfox.larger.context.menu", false);
user_pref("shyfox.disable.floating.search", false);
user_pref("shyfox.disable.compact.unified.extensions", false);
user_pref("shyfox.remove.window.controls", false);
user_pref("shyfox.enable.ext.mono.toolbar.icons", false);
user_pref("shyfox.enable.ext.mono.context.icons", false);
user_pref("shyfox.enable.context.menu.icons", false);
user_pref("shyfox.fill.accent.with.icons.fill.color", false);
user_pref("shyfox.force.native.controls", false);

// Linux / GTK helpers (window bottom corner rounding & Sidebery drag-n-drop fix)
user_pref("widget.gtk.rounded-bottom-corners.enabled", true);
user_pref("widget.gtk.ignore-bogus-leave-notify", 1);
