import { NativeModule, requireNativeModule } from "expo";
declare class PhysioNativeModule extends NativeModule {
  hello(): string;
  getDeviceInfo(): { model: string; apiLevel: number };
}

export default requireNativeModule<PhysioNativeModule>("PhysioNative");
