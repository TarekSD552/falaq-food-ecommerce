<?php

use Illuminate\Contracts\Console\Kernel;
use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Ensure writable /tmp directories exist on Vercel's read-only filesystem
$tmpDirs = [
    '/tmp/storage/app/public',
    '/tmp/storage/framework/cache/data',
    '/tmp/storage/framework/sessions',
    '/tmp/storage/framework/views',
    '/tmp/storage/logs',
    '/tmp/bootstrap/cache',
];
foreach ($tmpDirs as $dir) {
    if (! is_dir($dir)) {
        @mkdir($dir, 0777, true);
    }
}

$cacheEnv = [
    'APP_CONFIG_CACHE' => '/tmp/bootstrap/cache/config.php',
    'APP_ROUTES_CACHE' => '/tmp/bootstrap/cache/routes.php',
    'APP_EVENTS_CACHE' => '/tmp/bootstrap/cache/events.php',
    'APP_PACKAGES_CACHE' => '/tmp/bootstrap/cache/packages.php',
    'APP_SERVICES_CACHE' => '/tmp/bootstrap/cache/services.php',
    'VIEW_COMPILED_PATH' => '/tmp/storage/framework/views',
];
foreach ($cacheEnv as $k => $v) {
    $_ENV[$k] = $v;
    $_SERVER[$k] = $v;
    putenv("{$k}={$v}");
}

require __DIR__.'/../vendor/autoload.php';

/** @var Application $app */
$app = require_once __DIR__.'/../bootstrap/app.php';
$app->useStoragePath('/tmp/storage');

// Auto-initialize SQLite demo database in /tmp on cold start if using sqlite
if (($_ENV['DB_CONNECTION'] ?? getenv('DB_CONNECTION') ?: 'sqlite') === 'sqlite') {
    $dbPath = $_ENV['DB_DATABASE'] ?? getenv('DB_DATABASE') ?: '/tmp/database.sqlite';
    if (! file_exists($dbPath)) {
        $bundledSqlite = __DIR__.'/../database/database.sqlite';
        if (file_exists($bundledSqlite)) {
            @copy($bundledSqlite, $dbPath);
        } else {
            @touch($dbPath);
            $console = $app->make(Kernel::class);
            $console->call('migrate', ['--force' => true]);
            $console->call('db:seed', ['--force' => true]);
        }
    }
}

$app->handleRequest(Request::capture());
