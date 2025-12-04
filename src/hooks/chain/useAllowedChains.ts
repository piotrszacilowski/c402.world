import { PROTOCOL_CHAINS } from '@/config/protocolInfo';
import { useMemo } from 'react';

const useAllowedChains = () => {
  return useMemo(() => {
    return PROTOCOL_CHAINS;
  }, []);
};

export { useAllowedChains };
