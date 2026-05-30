// Tracks network reachability so screens can show an offline banner.
import {useEffect, useState} from 'react';
import NetInfo from '@react-native-community/netinfo';

export function useConnectivity(): boolean {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const unsub = NetInfo.addEventListener(state => {
      // isInternetReachable can be null while unknown — treat that as online.
      const reachable = state.isConnected && state.isInternetReachable !== false;
      setOnline(!!reachable);
    });
    return unsub;
  }, []);

  return online;
}
