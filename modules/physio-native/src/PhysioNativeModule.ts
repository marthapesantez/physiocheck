import { NativeModule, requireNativeModule } from "expo";
declare class PhysioNativeModule extends NativeModule {
  hello(): string;
  getDeviceInfo(): { model: string; apiLevel: number };
  setLastCheckIn(value: string): void;
  getLastCheckIn(): string | null;
}

export default requireNativeModule<PhysioNativeModule>("PhysioNative");
