@php
    try {
        $branding = \App\Models\Setting::getValue('branding', []);
        $seo = \App\Models\Setting::getValue('seo', []);
        $pixel = \App\Models\Setting::getValue('pixel', []);
    } catch (\Throwable $e) {
        $branding = [];
        $seo = [];
        $pixel = [];
    }
    $siteTitle = $branding['site_name'] ?? $seo['meta_title'] ?? config('app.name', 'Falaq Food');
@endphp
<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="csrf-token" content="{{ csrf_token() }}" />

        <title inertia>{{ $siteTitle }}</title>

        @if(!empty($branding['favicon']))
            <link rel="icon" href="{{ $branding['favicon'] }}" />
        @endif
        @if(!empty($seo['meta_description']))
            <meta name="description" content="{{ $seo['meta_description'] }}" />
            <meta property="og:description" content="{{ $seo['meta_description'] }}" />
        @endif
        <meta property="og:title" content="{{ $seo['meta_title'] ?? $siteTitle }}" />
        @if(!empty($seo['og_image']))
            <meta property="og:image" content="{{ $seo['og_image'] }}" />
        @endif
        @if(isset($seo['allow_index']) && $seo['allow_index'] === false)
            <meta name="robots" content="noindex, nofollow" />
        @endif
        @if(!empty($pixel['fb_domain_verification']))
            <meta name="facebook-domain-verification" content="{{ $pixel['fb_domain_verification'] }}" />
        @endif

        <!-- Fonts: Plus Jakarta Sans + Hind Siliguri for crisp English & Bengali -->
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link
            href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
            rel="stylesheet"
        />

        @if(!empty($pixel['gtm_id']))
            <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','{{ $pixel['gtm_id'] }}');</script>
        @endif
        @if(!empty($pixel['ga4_id']))
            <script async src="https://www.googletagmanager.com/gtag/js?id={{ $pixel['ga4_id'] }}"></script>
            <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','{{ $pixel['ga4_id'] }}');</script>
        @endif
        @if(!empty($pixel['meta_pixel_id']))
            <script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','{{ $pixel['meta_pixel_id'] }}');fbq('track','PageView');</script>
        @endif
        @if(!empty($pixel['tiktok_id']))
            <script>!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=i;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load('{{ $pixel['tiktok_id'] }}');ttq.page();}(window,document,'ttq');</script>
        @endif
        @if(!empty($pixel['clarity_id']))
            <script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","{{ $pixel['clarity_id'] }}");</script>
        @endif

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
        @inertiaHead
    </head>
    <body class="antialiased">
        @inertia
    </body>
</html>
