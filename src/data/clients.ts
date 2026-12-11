/** Logotypy klientów i partnerów (białe, przezroczyste PNG w public/clients). h = wysokość w px, dobrana do wagi wizualnej. */
export interface Client {
  name: string;
  logo: string;
  w: number;
  h: number;
  size: number;
}

export const clients: Client[] = [
  { name: 'Bella Skyway Festival', logo: '/clients/bella-skyway.png', w: 318, h: 240, size: 64 },
  { name: 'Gaming Factory', logo: '/clients/gaming-factory.png', w: 264, h: 240, size: 60 },
  { name: 'Asmodev', logo: '/clients/asmodev.png', w: 230, h: 240, size: 60 },
  { name: 'Manager Games', logo: '/clients/manager-games.png', w: 581, h: 187, size: 46 },
  { name: 'Rock Game', logo: '/clients/rock-game.png', w: 404, h: 240, size: 54 },
  { name: 'TAK', logo: '/clients/tak.png', w: 600, h: 225, size: 36 },
];
