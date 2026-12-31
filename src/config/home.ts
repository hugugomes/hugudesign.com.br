/**
 * Dados da home v2 (issues #9, #10 e #11): quais imagens entram em cada seção.
 * As imagens ficam em src/assets/home/<id>.{webp,jpg,png} (ids herdados do canvas
 * "Home v2"). Textos ficam em src/i18n/home.ts, nunca aqui.
 */

/** Parede de projetos em p&b atrás do hero (4 fileiras que deslizam com o cursor). */
export const HERO_WALL = [
  "46f59f8451c5d776dd128ca0b098cce3",
  "18a5d53192f9f73de1266ee561ecbeef",
  "252a3afb781090fe82934c62b1ac4324",
  "cacae04200ccb4864057b82c47864418",
  "evento-espectro-2",
  "01f597092797f4bd1b569bb7acbafe5f",
  "7c210ffc376a2613df4d01a063921967",
  "24f077b23a437201430319e2739105e7",
  "4d36a0e747cdc329f6fa6420cd462611",
  "0fb07efe5243be38922eb16668d65c5d",
  "5d3e50916390bf25816d1321b1027f2b",
  "f7d86a769aab1d0ce84dadf80595893a",
  "2bf453809b38f56800cd5cf58dbc9699",
  "9f76cc8a6df6db6842f4c4f15eb2eaf5",
  "dad48dcb14cab4f0cee0ebff672d98c6",
  "18b40238035806ce9d11e1cb0c4c72b6",
  "sobral-1",
  "7e5c26ce55ab589a7642de2c46ca87a6",
  "claudio-1",
  "evento-thiago-1",
  "d1ef4df00fea8e90e0cb5681450cc286",
] as const;

export const HERO_PORTRAIT = "b0e60d38a640a78f890a589c7015fd5d";
export const HERO_HALFTONE = "863897a9afb30b362d476a4fa4b78a6b";
export const LOGO = "318db62ff904de6a778bb0f508d51f46";
export const ABOUT_PORTRAIT = "7ed04ef32ca6ac686f718bf2b9085792";

/** Destaque do portfólio. */
export const FEATURED = { key: "arcanjo", img: "7c210ffc376a2613df4d01a063921967" } as const;

/** Cards grandes (4 : 3), cada um com a página do projeto. */
export const WORK_BIG = [
  { key: "teaGv", img: "capa-tea", page: "/projetos/tea-gv/" },
  { key: "espectro", img: "capa-mapa", page: "/projetos/mapa-espectro/" },
  { key: "sala", img: "capa-sala", page: "/projetos/sala-de-descompressao/" },
  {
    key: "benfeitores",
    img: "capa-benfeitores",
    page: "/projetos/benfeitores/",
  },
  { key: "gru", img: "18a5d53192f9f73de1266ee561ecbeef", page: "/projetos/gru-convention/" },
  { key: "sitio", img: "capa-sitio", page: "/projetos/sitio-vai-e-volta/" },
] as const;

/** Campanha que ocupa a fileira inteira: três lâminas (3 : 4) lado a lado. */
export const WORK_TRIO = {
  key: "anjos",
  year: "2026",
  slides: ["anjos-1", "anjos-2", "anjos-3"],
} as const;

/** Carrosséis (`covers`: seleção de capas do cliente): a capa abre um trilho com tudo. */
export const RAILS = [
  {
    key: "sobral",
    ratio: "4 / 5",
    slides: ["sobral-1", "sobral-2", "sobral-3", "sobral-4", "sobral-5", "sobral-6"],
  },
  {
    key: "claudio",
    ratio: "4 / 5",
    covers: true,
    slides: ["claudio-1", "claudio-2", "claudio-3", "claudio-4", "claudio-5"],
  },
  {
    key: "anateresa",
    ratio: "4 / 5",
    covers: true,
    slides: ["anateresa-1", "anateresa-2", "anateresa-3", "anateresa-4", "anateresa-5"],
  },
  {
    key: "jorge",
    ratio: "16 / 9",
    cover: "jorge-capa",
    covers: true,
    slides: ["jorge-1", "jorge-2", "jorge-3", "jorge-4", "jorge-5"],
  },
  {
    key: "ana",
    ratio: "4 / 5",
    slides: [
      "18b40238035806ce9d11e1cb0c4c72b6",
      "b8eb958f0c2a3ea27c9a87b9b8f77b86",
      "9c5f087e0639c3b4c85f19b170458d15",
      "b21fb71aa47b161e2593d5aecec23d4c",
      "60d4efb8d20423eef30fe785a04c0871",
      "30ff145ea85c97d5bbd8b77b1fe4e3d9",
    ],
  },
  {
    key: "ricardo",
    ratio: "3 / 4",
    slides: [
      "24f077b23a437201430319e2739105e7",
      "93378820cd1631a7a73fb7c839f95c7a",
      "b560e840bc2f9a0ae613645a75d3ee6f",
    ],
  },
  {
    key: "trissomia",
    ratio: "3 / 4",
    slides: [
      "275717c4103c97f7052896bdf30fdaf0",
      "9f1aaa67b4a254aa417bd513d828300b",
      "5273b4f2152f6de374ff7f0eeebdbf48",
      "6c8e12e63344db02cf780a61155ca560",
      "9c87f06a7c379d88d10c1135ad3f878e",
      "8069b90cd59dbf02cfb673aa82f0ef63",
      "231c7793c98976d3f1ccb3fc7b1089b8",
    ],
  },
  {
    key: "bruna",
    ratio: "4 / 5",
    slides: [
      "7e5c26ce55ab589a7642de2c46ca87a6",
      "47483676eb8d5922db8730c8a88bfc0f",
      "8c893b5693a78bdb4ac459f25813e494",
      "7c0f1eb57324f37c3d01fb72fbc1fa2f",
      "119d5a9a224603bd6666a57372ac22ec",
      "dfacc314b895a7d690caf9b6d0f5ea99",
    ],
  },
  {
    key: "carlos",
    ratio: "4 / 5",
    slides: [
      "97487d8758aceb7258e5643e425fcdb1",
      "ca0d1efc03921a87e7149584644232f0",
      "c34c4c5be0219cf5930f6218fc9b6533",
      "a114041111ad3d54966ef78b33eaa577",
      "4645aed342218d3885ec28a660c52d3c",
      "5cc6f7f925655a46b70b3f25f7b4727e",
    ],
  },
  {
    key: "superdotacao",
    ratio: "3 / 4",
    slides: [
      "96f17f969f89f45e090dbd2ce7165eea",
      "fc1effc53b46a205577663605fa0ba4f",
      "1c4dee5cf1ddb30af775f0e7f3ff3802",
      "1d47429ac213ae0566074734163c3912",
      "c72e87aacb0416db886f21baf6604364",
      "56d35cf529d3f6cfa96ff2071dd6c59a",
    ],
  },
] as const;

/** Estáticos em bento grid (`big` ocupa 2 × 2), abrem no lightbox. São 15 peças com 3 grandes: 24 casas, sem buraco. */
export const STATICS = [
  { id: "peca-sopra", big: true },
  { id: "peca-teresinha", big: false },
  { id: "peca-brand-1", big: false },
  { id: "peca-habemus", big: false },
  { id: "4097fecca64edf5124785142be33e1d1", big: false },
  { id: "peca-brand-3", big: false },
  { id: "1d27afc46d663148e8d64cdf65d2bda7", big: false },
  { id: "peca-brand-5", big: true },
  { id: "6e3cf2df04bc30487070f16fa679959d", big: true },
  { id: "peca-agostinho", big: false },
  { id: "peca-brand-4", big: false },
  { id: "42872eae459bcc63f3f1d4a78d18bf16", big: false },
  { id: "peca-brand-2", big: false },
  { id: "d1ef4df00fea8e90e0cb5681450cc286", big: false },
  { id: "0c6b9d08206dcb36817635b758a66520", big: false },
] as const;

/** Cobertura de eventos (CMAC, Congresso INA e Congresso Espectro 2026): parede em perspectiva. */
export const COVERAGE = [
  "52419eecfe2bb3f4ce4122e20ceafe1b",
  "59931065801ae9a28b5460f21c1f3654",
  "c23165de84aab7aa5d20db8867e74701",
  "70810cedff76aab789f07872444d85ca",
  "a74ab091142099a71fe09d96c53f1b1f",
  "6865953f087b8f8bb2a84ca648dcacc7",
  "2d1bc6152b5fdf12c63833011b461531",
  "cf07677c8ae4cee2b8f2486327f6e2a7",
  "9efe09b6125a1d79f3eff59af9bb8a22",
  "1583e2eb2f0f0436f72f241a565cd9c7",
  "c2cd2d2ca87771a10e4ce728d98348be",
  "179ae044951a69008c4ade866fd36c91",
  "03e937a5545fb4b573d1cfab28c9e32f",
  "cf3880ee912c2dd6caa2a7308bac80c9",
  "04172f08b3e4b7a9fdf7b604c812e0b3",
  "e15ae9c6870831853eb0a67af8e556b3",
  "6695c2747c92dd4aa56b45878e2fd144",
  "338b7efba7ed882b32f98a25e0bde9ed",
  "0b77c97fcffa164b80e0790a2f6dc9c7",
  "10168f8b731fb6c67494a279f528535b",
  "b6421a46c3f8b5213962d52feb358437",
  "9a79b7dadfc463916594a0e57cc6d1d8",
  "432d4168d30d3fd9b19341ccee4d4795",
  "7de97ab02e3faf17b5baac0ec1999d95",
  "4eb700cfa9c4a047c34e8543f876c214",
  "evento-espectro-1",
  "evento-espectro-2",
  "evento-cina2-1",
  "evento-espectro-4",
  "evento-espectro-3",
] as const;

/** Peças por evento: a capa abre o trilho daquele evento. */
export const EVENTS = [
  {
    key: "espectro",
    ratio: "3 / 4",
    cover: "evento-espectro-1",
    slides: [
      "evento-espectro-1",
      "evento-espectro-2",
      "evento-espectro-3",
      "evento-espectro-4",
      "evento-espectro-5",
      "evento-espectro-6",
      "evento-espectro-7",
      "evento-espectro-8",
    ],
  },
  {
    key: "thiago",
    ratio: "3 / 4",
    cover: "evento-thiago-1",
    slides: [
      "evento-thiago-1",
      "evento-thiago-2",
      "evento-thiago-3",
      "evento-thiago-4",
      "evento-thiago-5",
      "evento-thiago-6",
      "evento-thiago-7",
      "evento-thiago-8",
    ],
  },
  {
    key: "cina2",
    ratio: "3 / 4",
    cover: "evento-cina2-1",
    slides: [
      "evento-cina2-1",
      "evento-cina2-2",
      "evento-cina2-3",
      "evento-cina2-4",
      "evento-cina2-5",
    ],
  },
  {
    key: "cina1",
    ratio: "4 / 5",
    cover: "evento-cina1-1",
    slides: [
      "evento-cina1-1",
      "e15ae9c6870831853eb0a67af8e556b3",
      "evento-cina1-2",
      "evento-cina1-3",
      "evento-cina1-4",
      "b6421a46c3f8b5213962d52feb358437",
    ],
  },
  {
    key: "cmac",
    ratio: "3 / 4",
    cover: "a74ab091142099a71fe09d96c53f1b1f",
    slides: [
      "a74ab091142099a71fe09d96c53f1b1f",
      "52419eecfe2bb3f4ce4122e20ceafe1b",
      "59931065801ae9a28b5460f21c1f3654",
      "6865953f087b8f8bb2a84ca648dcacc7",
      "2d1bc6152b5fdf12c63833011b461531",
      "cf07677c8ae4cee2b8f2486327f6e2a7",
      "9efe09b6125a1d79f3eff59af9bb8a22",
      "1583e2eb2f0f0436f72f241a565cd9c7",
    ],
  },
  {
    key: "gaucho",
    ratio: "16 / 9",
    cover: "evento-gaucho-capa",
    slides: ["evento-gaucho-1", "evento-gaucho-2", "evento-gaucho-3", "evento-gaucho-4"],
  },
] as const;

/** Slides de palestra: imagens em src/assets/home/palestra-<key>-<n>.webp. */
export const TALKS = [
  { key: "tamiris", ratio: "16 / 9", count: 6 },
  { key: "jean", ratio: "16 / 9", count: 6 },
  { key: "maria", ratio: "2 / 1", count: 6 },
  { key: "alexandra", ratio: "16 / 9", count: 6 },
  { key: "camila", ratio: "16 / 9", count: 6 },
  { key: "lais", ratio: "16 / 9", count: 5 },
  { key: "maia", ratio: "16 / 9", count: 5 },
] as const;

/** Mais projetos (ordem pensada para fechar duas fileiras iguais no desktop): cinza que ganha cor sob o cursor. */
export const MORE_PROJECTS = [
  { key: "estrateclass", img: "5d3e50916390bf25816d1321b1027f2b" },
  { key: "triwer", img: "dad48dcb14cab4f0cee0ebff672d98c6" },
  { key: "luau", img: "9f76cc8a6df6db6842f4c4f15eb2eaf5" },
  { key: "oftalmo", img: "2bf453809b38f56800cd5cf58dbc9699" },
  { key: "coroinhas", img: "3cbd9db95d55bcc64829310b6335cbea", contain: true },
  { key: "valorize", img: "0fb07efe5243be38922eb16668d65c5d" },
  { key: "ejc", img: "01f597092797f4bd1b569bb7acbafe5f" },
] as const;

/** Imagens dos 4 passos do processo, na ordem. */
export const PROCESS_IMGS = [
  "57b153bc122ff5a8c0ea0e7d7638b4fa",
  "252a3afb781090fe82934c62b1ac4324",
  "2f6adc505f7b60824b2cd513b1f5a61c",
  "341342bd4fd7f65d200ea7fbeaa25063",
] as const;

/** Catholicum Studio: dois cases com página e três desdobramentos. Crédito obrigatório. */
export const CATHOLICUM_CASES = [
  { key: "goncalo", img: "projetos/sao-goncalo-uniforme", page: "/projetos/colegio-sao-goncalo/" },
  { key: "brasao", img: "projetos/brasao-quadro", page: "/projetos/brasao-sacerdotal/" },
] as const;
export const CATHOLICUM_EXTENSIONS = [
  { key: "neves", img: "projetos/neves-canecas" },
  { key: "domingos", img: "projetos/sao-domingos-placa" },
  { key: "nazareno", img: "projetos/nazareno-camiseta" },
] as const;
