import java.util.Properties

plugins { id("com.android.application") }

// La web app sta nella cartella sopra android/: la copiamo dentro l'APK a ogni build,
// così l'app funziona offline dal primo avvio.
val webRoot = rootDir.parentFile

val genManifest by tasks.registering(Exec::class) {
    workingDir = webRoot
    commandLine("node", "tools/build_manifest.js")
}
val copyWeb by tasks.registering(Copy::class) {
    dependsOn(genManifest)
    into(layout.buildDirectory.dir("webassets/web"))
    from(webRoot) {
        include("files.json", "index.html", "privacy.html", "termini.html", "manifest.webmanifest", "assets/**")
        exclude("**/Thumbs.db", "**/desktop.ini", "**/.DS_Store", "**/*.pdf", "**/*.log", "**/*.tmp")
    }
}
tasks.named("preBuild") { dependsOn(copyWeb) }

// Chiave di firma: android/keystore.properties + kinesiology.jks, fuori da git.
// Va conservata: senza la stessa chiave Android rifiuta gli aggiornamenti dell'APK.
val ks = Properties().apply {
    val f = rootProject.file("keystore.properties")
    if (f.exists()) f.inputStream().use { load(it) }
}

android {
    namespace = "com.kinesiology.app"
    compileSdk = 36
    defaultConfig {
        applicationId = "com.kinesiology.app"
        minSdk = 24
        targetSdk = 36
        versionCode = 1
        versionName = "1.0"
        buildConfigField("String", "REMOTE", "\"https://contesamuele999-dev.github.io/kinesiology/\"")
    }
    buildFeatures { buildConfig = true }
    sourceSets["main"].assets.srcDir(layout.buildDirectory.dir("webassets"))
    signingConfigs {
        create("release") {
            if (ks.isNotEmpty()) {
                storeFile = rootProject.file(ks.getProperty("storeFile"))
                storePassword = ks.getProperty("storePassword")
                keyAlias = ks.getProperty("keyAlias")
                keyPassword = ks.getProperty("keyPassword")
            }
        }
    }
    buildTypes {
        // Debug: si aggiorna dal server locale (node tools/server_locale.js 8000) per provare l'updater.
        debug {
            applicationIdSuffix = ".debug"
            buildConfigField("String", "REMOTE", "\"http://10.0.2.2:8000/\"")
        }
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName(if (ks.isNotEmpty()) "release" else "debug")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    lint { checkReleaseBuilds = false }
}
