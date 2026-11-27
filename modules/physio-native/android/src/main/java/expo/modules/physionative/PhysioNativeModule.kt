package expo.modules.physionative

import android.os.Build
import android.content.Context
import android.content.SharedPreferences
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class PhysioNativeModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("PhysioNative")
    Function("hello") {
      "Hola desde Kotlin"
    }

    Function("getDeviceInfo") {
      mapOf(
        "model" to Build.MODEL,
        "apiLevel" to Build.VERSION.SDK_INT
      )
    }

    Function("setLastCheckIn") { value: String ->
      getPreferences().edit().putString("lastCheckIn", value).apply()
    }

    Function("getLastCheckIn") {
      return@Function getPreferences().getString("lastCheckIn", null)
    }

  }
  private val context
    get() = requireNotNull(appContext.reactContext)

  private fun getPreferences(): SharedPreferences {
    return context.getSharedPreferences(
      context.packageName + ".physio",
      Context.MODE_PRIVATE
    )
}
}
