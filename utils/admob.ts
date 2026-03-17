// AdMob service - works only in native builds
import { Platform, Alert } from 'react-native';

let RewardedAd: any = null;
let RewardedAdEventType: any = null;

export const initializeAdMob = () => {
  if (Platform.OS === 'web') {
    return false;
  }
  
  try {
    const adMobModule = require('react-native-google-mobile-ads');
    RewardedAd = adMobModule.RewardedAd;
    RewardedAdEventType = adMobModule.RewardedAdEventType;
    return true;
  } catch (error) {
    console.log('AdMob not available');
    return false;
  }
};

export const showRewardedAd = async (adUnitId: string, onReward: () => void) => {
  const isAvailable = initializeAdMob();
  
  if (!isAvailable || !RewardedAd || !RewardedAdEventType) {
    Alert.alert(
      'Funzione Non Disponibile',
      'La pubblicità funziona solo nell\'app installata.\n\n(Questo messaggio non apparirà nell\'APK)',
      [{ text: 'OK' }]
    );
    return;
  }

  try {
    const rewarded = RewardedAd.createForAdRequest(adUnitId);
    
    const unsubscribeLoaded = rewarded.addAdEventListener(
      RewardedAdEventType.LOADED,
      () => rewarded.show()
    );
    
    const unsubscribeEarned = rewarded.addAdEventListener(
      RewardedAdEventType.EARNED_REWARD,
      () => {
        onReward();
        unsubscribeLoaded();
        unsubscribeEarned();
      }
    );
    
    rewarded.load();
  } catch (error) {
    console.error('AdMob error:', error);
    Alert.alert('Errore', 'Impossibile caricare la pubblicità.');
  }
};
