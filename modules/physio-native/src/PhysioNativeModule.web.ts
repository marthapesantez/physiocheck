import { registerWebModule, NativeModule } from 'expo';

class PhysioNativeModule extends NativeModule<{}> {}

export default registerWebModule(PhysioNativeModule, 'PhysioNativeModule');
