package expo.modules.physionative

import android.os.Build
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
  }
}
