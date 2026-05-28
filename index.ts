import SinricPro from 'sinricpro';
import { SinricProSwitch } from 'sinricpro/devices';
import wol from 'wake_on_lan';
import { promisify} from "node:util"


const wakeAsync = promisify(wol.wake);


const APP_KEY = process.env.SINRIC_APP_KEY;
const APP_SECRET = process.env.SINRIC_APP_SECRET;
const DEVICE_ID = process.env.SINRIC_DEVICE_ID;
const TARGET_MAC = process.env.TARGET_MAC || '00:d7:6d:30:4c:ec';




const config = {
  appKey: APP_KEY,
  appSecret: APP_SECRET
};


async function main() {


  const serverSwitchDevice = SinricProSwitch(DEVICE_ID)

    serverSwitchDevice.onPowerState(async (deviceId, state) => {
      console.log(`Device turned ${state ? 'ON' : 'OFF'}`);

      try {
        if (state) {
          await  wakeAsync(TARGET_MAC)
        }
        return true

       } catch (error) {
        console.error(error);
        return false;
       }
    });


    SinricPro.add(serverSwitchDevice);

    SinricPro.onConnected(() => console.log('Connected!'));
    SinricPro.onDisconnected(() => console.log('Disconnected!'));

    await SinricPro.begin(config);


}

void  main()
