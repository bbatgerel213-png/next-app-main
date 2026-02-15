import HomeClient from './components/client/HomeClient';
import { OFFICIAL_BOTS, SCRIPT_BOTS, Bot } from './types/bots';

export default function Home() {
  const allBots: Bot[] = [...OFFICIAL_BOTS, ...SCRIPT_BOTS];
  const defaultBot = OFFICIAL_BOTS[0];

  return <HomeClient initialBots={allBots} defaultBot={defaultBot} />;
}
