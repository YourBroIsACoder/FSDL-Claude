import {
  Show,
  Episode,
  CastMember,
  Channel,
  TvGuideItem,
  RegionalItem,
  ClassicReel,
} from "@/types";

// ─── Shows ───────────────────────────────────────────────────────────────────

export const shows: Show[] = [
  {
    id: "1",
    slug: "malgudi-days",
    title: "Malgudi Days",
    genre: "Drama",
    year: 1986,
    seasons: 4,
    rating: "U/A 13+",
    description:
      "Based on the works of R.K. Narayan, this timeless classic explores the lives of people in the fictional town of Malgudi. Experience the innocence of Swami and his friends in this remastered edition.",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBRLmNBtMgvG37UlPGpIvZ_p54TEaNXVaAhPZQYGLy9Flg7ryb-sphtinLhtmh1-lpKmuM46ylLNfqBujdt3gwwjGAvIH58LlYRQtba6CoIx0j92QJSLLunmG-1CiO7B80J05CeD6b76GS-g8APAyJwkZNToVt3I7VCAm2hlyURAY8xcGqxYozpLpyfqPqivSMkl21ypbwl3-MzrWM9Xy0xha7RkFZAgtDII8SVqecxRXVhaC9tDBhOhhAxSUj3vUlw9dJU1faYMn8",
    archiveId: "DD-86-MALG-01",
    language: "Hindi / Eng",
  },
  {
    id: "2",
    slug: "byomkesh-bakshi",
    title: "Byomkesh Bakshi",
    genre: "Mystery",
    year: 1993,
    description: "The iconic Bengali detective in classic mysteries.",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBTXH_7IGychGa6xLW_7vuBKQfJCb7DGHS3aQCPbBurln670UAaF5PZH2M-jDjhvp1Cf7YHEnZ8VX9Hae_OjwWhDE8yqDYbUYQjSapimTURLRy8POOyD0yIDZ2ne8tIDvWsVYop_0lRHLh2AAjOHir8ld6fOy4cKRqufBUowZCkjyUI9h06hikDlSmWI3gZX1ClQcYOzeFlJ4iRsm-d13fBp2n3unICooeXvw1ldVzr4RKCQamp73tJgDcsTHM3n68sJ2zso5BYvNA",
    tag: "ARCHIVE #932",
  },
  {
    id: "3",
    slug: "fauji",
    title: "Fauji",
    genre: "Action",
    year: 1989,
    description: "Military drama featuring brave soldiers.",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCg6DQYRKzdD7vhGgckXE5PUA1KJ04NaKdOxDxxgPZ-B61rfyj5mdsOd0n49JzEip8vdwobVr6t7JciaPB6GZLXLuLUlQvOvMNs-ZmXqT6XlcagJ23Q43cO-paODlgaFu0rIAprdRpAXemzKqlu5eK1SQ1nZBSDL5AU9-MBbYGfh7c3xvjgtyvBghFfa0ifybRG0JQVoMx0NCJXZdmbSM-2PbxUHEX9s-yWm2VRLYIvSMWHAbjgwdkxGrR0jnjTnlkx-cV7AEQWluY",
  },
  {
    id: "4",
    slug: "nukkad",
    title: "Nukkad",
    genre: "Comedy",
    year: 1986,
    description: "Street-corner comedy about everyday Indian life.",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBNxATx9-aBkrpbZzMc5w1F0Lmbui0Bpjz449D09kPIhrSGdZAPETkZinM_CZoQ0uSj401UaEUPYEouy2gmGFNF0iHgIwoNoz07TzpYXKemtWqXJKJWqBiC6RujtFVtzpFqicPqDvM5go2-jouGQ1sPASE4ELPjUl-jh5vfV6eymrJsRVHVKHBjWdVyo8ks1gjPOKCu_mEUnDITCuILzdNnJ_N6OkDamU0bipLji841J41Mp0-ed-oiBFu75blvVPsJj8lJX5pmXnU",
  },
  {
    id: "5",
    slug: "mahabharat",
    title: "Mahabharat",
    genre: "Mythology",
    year: 1988,
    description: "The epic tale of the Kurukshetra War.",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDF8KxuFzY9fOq1um1Gf4ijCzlGv3JvBidxugStfp6OhpT5F5Qfc___qK2g1h-C3wu-8j3Yqq9_jOvaALgf1C1s9d-wb04SUoo-VzjHUMCkRM3kMZ2agNdvCPlzLdUxdpixtAAT8L1N5fkjWU_gamaAMP0KY78cEVOeYUxSu4b0eWB8kbOSbODZ-fcfW1LrkjMctCz_kyoO-STHP4AHo6JTz-k0egLAms7G0N_fdBzxblbaFChr4MBLSTvhypBp-tPixbhvn-rniGI",
  },
  {
    id: "6",
    slug: "hum-log",
    title: "Hum Log",
    genre: "Soap Opera",
    year: 1984,
    description: "India's first soap opera about a middle-class family.",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDT5avw3E79iwB1axrAjRlQsCBcyQDhb8EWslBiTrQSffN9Xp-fj5yYA2xuTNVZZoxYfLZ_DUb2N46adkAkkkrCJlpoXpXi34aPzY_iChb8BxXfunPZHsbJ9i-qrOhut3Abz62W5q7AAKWx3ffmXUXDGMLgGZ_UY1Ye0jW4tP_qHh0U1NNHO_05RQoo_xuWifGoolbOfHa8b-Qcwz29c-OU3gASLrcomnU5YUZ45-fOmicL_k_RdWVjU9yja2Wjq0449HzzvWv_OL4",
  },
];

// ─── Golden Era Shows (Archives Page) ────────────────────────────────────────

export const goldenEraShows: Show[] = [
  {
    id: "g1",
    slug: "chitrahaar",
    title: "Chitrahaar",
    genre: "Music",
    year: 1982,
    description: "Weekly Bollywood song compilation.",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDicpps84rRpfIWxB-phfua67cpwvzYhl1-1P49xrH0tI4IVZuVZ0fvBty9RYzo3BXeI_tlOtqvpBZ_cuIxKG7vorhy6E7wqHZ0H-RJnSf3n_gQL5krD3r0DG5mmIzcCIJzzZGXPclmV3RvO2NtkzMFblnTkfYiuGm49yGlPxI9FFHxKJlgZGJrg9K0sRvaRvcMT76kvet94h7Sf3237aNtLi4V0dLgpjN2X5b0ETP0CzyLvbO7oTHL4k-El7BVb5PB8IUtI8OHsg8",
    tag: "#MUSIC",
  },
  {
    id: "g2",
    slug: "shaktimaan",
    title: "Shaktimaan",
    genre: "Superhero",
    year: 1997,
    description: "India's first and iconic superhero.",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC94Ob2J9FPkQAc-igjAuiUK7OsYZ7OB0BKxUaDQzGtgct-SgRHGuzli8t61oRLGQCsrgbxpKpZ4HhhbjGd7A45QkMflQqqFxNnBsuztAh5PVKdfWfZr3-28ZI6EuCpXnfcPkFgXEZUFSH9mw2bqGLavAm5gE1k50M2fff6BqfMMchPJEhMqI5IeyuRfpx5kgDkCtkxmZpVx1D1UunOg-n7HdZ16pE-0wQL58bMTpJLZUaqa6w",
    tag: "#SUPERHERO",
  },
  {
    id: "g3",
    slug: "dekh-bhai-dekh",
    title: "Dekh Bhai Dekh",
    genre: "Comedy",
    year: 1993,
    description: "A hilarious family comedy.",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDzwwXIlfezOd0vcSclh2cNCrrJHuk0CiL5EAFiX5OtvP5XIZvEUbnMtO-l-E0gfTo0bMVCQZeMYDbVKO99kKNXCbcQyKuEa3lV81FS8Bg1foVVJtk5NaFs4VA0Q8K8cSUW_fY2x5Y2qhWzLDC6TGXAOuQJ-8WSlAPTtdJYxghAg6cVPa8355BBk8cMLUEwMMjqde1Dj5HnCnTJzcVwxtvHFlKyzqVfSgOLh1d30CbGNj1CTv5lKLuAgNpG0ZWGBNmAiqh68sZPCRA",
    tag: "#COMEDY",
  },
  {
    id: "g4",
    slug: "byomkesh-bakshi-archives",
    title: "Byomkesh Bakshi",
    genre: "Mystery",
    year: 1993,
    description: "Gripping detective mysteries.",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA8_vQ2tS4blmnhEV1ly8lYw1nrV67LSSmozIYXfYQEevPdJwzB8wbcQwQXJnY8HrZNO1wL_AaMMs1TmJIB44PT5ehOG6F7Qc3tBCaEsl73vSjGWHNH5N5jbA6P991LAYHJwn2f35I19Ml4Ff4F7ABzQJ8lMdcaTJM7dIECZb4AcQjZytBkwOLIg076TdtMEkpOkWjMPvVgzeFqXKvrhn4PlzsPzAPJ_kDqPqM2PDxjBOhiIlLXEaQc8K0nwxrmmN-ZFQTrUwnC2zw",
    tag: "#MYSTERY",
  },
  {
    id: "g5",
    slug: "ramayan",
    title: "Ramayan",
    genre: "Mythology",
    year: 1987,
    description: "The timeless epic of Lord Rama.",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDiW0Q1QvBnhdEGsEs6889DtkEvs4zkR8tGaQh_tM4JQYrX9-4_fxx22XzUy6yFEQofOvdk1d_4-Hoh8lZvem7rUKuuEFqDNzmI8FzVOIOOYKpZHSXFv7mrz46_t8DqIftmszvm48YGfrTvtg2ADoJf0VDlrEAGkd6mZF609Tp9mG7EGu2JYv4oz2_sm-zrmMbuLOGlMbp8hQR54hjJyUXplJH94F3ORJVO2vhY4QLal7DmLVfgw3J1wOZTu_PvHkqWa38LhwQ3rD4",
    tag: "#MYTHOLOGY",
  },
  {
    id: "g6",
    slug: "hum-log-archive",
    title: "Hum Log",
    genre: "Drama",
    year: 1984,
    description: "India's first soap opera.",
    coverImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCvXd2SNKNSc86sptGkqgMShjDMKMw1_7yZaJVH2ApwQMNq45KG1gCe9oV9UzD2ckiETpTtxf4blZfqtdDocTbIyGuchyY_EE5e6goJerumJRYSEPUNio7dBG6XtcnKpRBVpG5rT3f_cMl6AK3NHA4XjpxjIzwqd6o0_OOSgN8oi9vWLLqi3LFpybYL9tx8uK_KAIOR1oLTimfykFlj93s9OH1mViv8pTotfjsMxfdqw46PVUBjyXnyTkTA72eAYilEGLQkBOGpG5k",
    tag: "#DRAMA",
  },
];

// ─── Episodes ─────────────────────────────────────────────────────────────────

export const malgudiEpisodes: Episode[] = [
  {
    id: "e1",
    showId: "1",
    season: 1,
    episode: 1,
    title: "Swami and Friends - Part 1",
    description:
      "Swami's innocent life in Malgudi takes a turn when he decides to form a cricket club with his friends.",
    airDate: "SEPT 24, 1986",
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAyP-7NhbE_Dvi9W3xPnboinY19SX-X540NKJz-GvPzRbxMTEKX1GVcTrggniI5Z1ORy0_iMRAUvx9AWIWCAyeKMqEHBWKyfL5YOSyEV6OAWYRbhSyigqPrSMC309ntINXxQXJMCQt9WI1B4GA18PuXjVFRbMnLy-eqbe7lXTvJzHCoJi8B_KE4BPcvrA6MlYxovpEKXaCHBeuaGAKg3K8hGe5QJ5Ik0b54He_IgNjdKfLdtPw5NNAm2boK-wzU0l59EyeultMIigk",
  },
  {
    id: "e2",
    showId: "1",
    season: 1,
    episode: 2,
    title: "Swami and Friends - Part 2",
    description:
      "Tensions rise as the examination dates approach. Swami finds it hard to concentrate on his studies.",
    airDate: "OCT 01, 1986",
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBQMnX9c8FMBculvC-WAn0sHACV83ChhsX4p3-W7cCmyigCeEyBz3WKIIFVusie5S5aZmdnC0PgfoL-FwvGjYjtPgQq0lCLXOcglypdbSf5opRfTXOEHqYNKT_JFq7tXS9ILMak2S3yD_UoVABW-IrzXkKIRQlHTnLx28KipqJzUYTebYEiRzxr07v9DGOD1isJTt0TRQonxTwyuk_QkrLmgo5xMNELTjcM0LmrAmhGDcVQK9fO20EiniCiIYOm0V2WmrszEROPMws",
  },
];

// ─── Cast ─────────────────────────────────────────────────────────────────────

export const malgudiCast: CastMember[] = [
  {
    id: "c1",
    name: "Shankar Nag",
    role: "Director",
    photo:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCxGi-WkuYppp8g91aukUdB_ipUiIkHDaymv93wtOZ9Kg-PrYQjRVDgORvFHzJjFC9eQbug4p3UES6Dhkjm339oEEj6YINe4JQ6ZPf8blp1GqjpRTt-urHEdKEKJuJLlRc5E8tKIQ-vYWc-oSmdpQ_t6LpUNAdP2tqtY3Q5NjUVWFQeNRjJwpruB52cJ2mRsK_ZxMNlveejUFohVBxtJPpW5JBbPbFoPNu_k3bkupqmrQYsuCkZhmYXyKRPc-5HfJ-4hFBNC4wwFSA",
  },
  {
    id: "c2",
    name: "Master Manjunath",
    role: "Swami",
    photo:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBu5fxknb3fW2kKvgN_D8knPOXn8n36kKGgIRxTveyRNYnEF6YWf_3jIBMlXR_rT1GWf8tHuTu-SgRHGuzli8t61oRLGQCsrgbxpKpZ4HhhbjGd7A45QkMflQqqFxNnBsuztAh5PVKdfWfZr3-28ZI6EuCpXnfcPkFgXEZUFSH9mw2bqGLavAm5gE1k50M2fff6BqfMMchPJEhMqI5IeyuRfpx5kgDkCtkxmZpVx1D1UunOg-n7HdZ16pE-0wQL58bMTpJLZUaqa6w",
  },
  {
    id: "c3",
    name: "Girish Karnad",
    role: "Swami's Father",
    photo:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDiBoYd5ER4dvAhKr5gEaAfL3XmZMr0BI04yrqW4tunfaA__QPC38_zsVq7daRCwOCGkJB2araoFFBt5xgDDmhtve8DVxY6fK230uuDLCaPr0XG6FshdWz2qyWuOdRR98u338voPAs-1CR642PkUkz7S3fXqAxxTCDohI0icsGc0YiPFOO_eTYbPYESqJdt4qNrBlK52AW8Qvq31yseHflUTM8aGZMZNvE6jtzRq9BzQ2W5f2oJYCfqbYYnECKmFAkbLNzG0QOjLvw",
  },
];

// ─── Channels ─────────────────────────────────────────────────────────────────

export const channels: Channel[] = [
  {
    id: 1,
    number: "01",
    name: "DD National",
    currentProgram: "Republic Day Parade 2024",
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAwE_G0CUXT-iri9pnn6k82R_HerxtByuDv-FDTJogtVWzp3AB83IzrHZ4f5YSOjilYR5MzVDdXstPMtF_v-RV7eepu57kaGxC9pKWEfcpk0j3IZvEEjZ6Xuoc_Ll_zl5bJeYLvvDncc57Jpi8tjj-EvuuGa8GqCvw0RHfKPwZjdBuBP2uD5lJheOYsjiKqnp_g_lph1LtTBcP-lA-2E0VQlmMcMPE7wXUHDUJ1fKYkNTQPrcZbu1Ia_7J0t3_2XKBmlmOxbLh1dgk",
  },
  {
    id: 2,
    number: "02",
    name: "DD News",
    currentProgram: "Mid-Day Samachar",
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA4FYeMCmMxZoxIJS_sHK-s0KERiyzbYdRqix5LlwgUld_DnIWhGxcTbuFRTEQu1Krn7KMXEZB7dLPhvH1dhya7zrX94-iWVkOWIA8Zlh4emCzCr_wvvtBhkF10JMI7kdoK0ZMmIXnbB3qcPHZ3QXZwoJuFVzUYws3U8JAOf2IrM4vLJUTpYinz0fdRf2BwSt5b5R-krP9M0watIUNjFHC5KiGJrvHZm7vVaN_S_trw4z0KT8L5HXXVAxvwbIvnUYu8tRckH8W-d1k",
  },
  {
    id: 3,
    number: "03",
    name: "DD Sports",
    currentProgram: "India vs Australia - Test",
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA4hwqQBZTVoJ0Fh8y04tsghWDQ6yFTeqo8Ly-h2x5KVw9iCKwBF6ZA_MdCe9tWF0TZPRvXOthZLPMd3INygUDC2tRCUzNHlwRcsdsuapRWEo4tO3VvCDHBNtBY_nyz03AGc6A6Yg2pQ7CLkSrbMtWNjEGC86CqK4EKKYWz-0hioaMdfQWb7VUSklMeBXIyV75ujfxcVTJ3G4nq965nWkt6_717g4j8Wmp30MzAJue_1QtGXIjPgj5T9QuEWaFY4IrgTgC5stfh_A0",
  },
  { id: 4, number: "04", name: "DD Bharati", currentProgram: "Chitrahaar", thumbnail: "" },
  { id: 5, number: "05", name: "DD Kisan", currentProgram: "Modern Irrigation Tech", thumbnail: "" },
];

// ─── TV Guide ─────────────────────────────────────────────────────────────────

export const tvGuide: TvGuideItem[] = [
  {
    time: "09:00",
    period: "AM",
    title: "Republic Day Parade",
    description: "Live coverage of the Republic Day celebrations from Kartavya Path, New Delhi.",
    isLive: true,
  },
  {
    time: "12:30",
    period: "PM",
    title: "National News",
    description: "Comprehensive news coverage of national and international events.",
  },
  {
    time: "01:00",
    period: "PM",
    title: "Krishi Darshan",
    description: "Agricultural program for rural development and farming techniques.",
  },
  {
    time: "01:30",
    period: "PM",
    title: "Rangoli",
    description: "Weekly music show featuring classic Bollywood songs.",
  },
  {
    time: "02:30",
    period: "PM",
    title: "Samachar",
    description: "Afternoon news bulletin.",
  },
  {
    time: "03:00",
    period: "PM",
    title: "Chitrahaar",
    description: "A television program featuring song clips from Hindi films.",
  },
];

// ─── Regional Highlights ──────────────────────────────────────────────────────

export const regionalHighlights: RegionalItem[] = [
  {
    channel: "DD Malayalam",
    title: "Kerala Festival Special",
    description: "Live coverage of the annual boat race from Alappuzha.",
    timeAgo: "2h ago",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuADeCiZikXPFUBoB2YPo64nkn56zwkdldQPE0YM6geCTfMyOGMgDMA-AsMyoHhYkY3czgTGM89qRQG4wq5y_wWkCeooXJ1ybNuHlfVNW0_keFK4qfPqTkBQa9yulxp4JLEMgIgz-Ofa6lHBYIzuhY2IjCI42NNAKWmE7k2nYsR8nwRVY9ff19OVWvle8pcaRhVIINi3wuBWXgX1eNUxywJO9GGOkqNDXg7FcJJJry0TPBL_5R9tDysobt3b7fnWIyWp453Hu4MQIzg",
  },
  {
    channel: "DD Bangla",
    title: "Sonar Bangla",
    description: "Exploring the rich literary history of Kolkata's coffee houses.",
    timeAgo: "5h ago",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBPv4A4eBxPPD94-j5WoUoBOcmQsEeI1UbUIEGnUj3RcX5UTdX-WIZfBi3q-PKmly-pGLmtkASOaxU7Y0T-or6s3DM2O-buXtY-MKOfpKsMmVB9eCjqXMo9Tiwh23JJRZ3rJAmYxQXuvrIwD1FMtG7UjztlacKbRsihbZ10BLmwF3-cgMlphg-mNn0HMVW3ByCsNSQVvizBI4Po6GCjO_biGq3_BueMFh1c_dMKaKTgTlKTeQ75_Z3WBQGA7AmeLZMqMdMgnrOpCZU",
  },
  {
    channel: "DD Sahyadri",
    title: "Maharashtrachi Lavani",
    description: "Folk dance competition finals from Pune.",
    timeAgo: "Yesterday",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBbBR2mqsuQ74teT8YtLh36C50W0dWW9mYS8W42NCzVACpfKFpk9BdKFvwahT41n5hCK3LnqYE-EZS2H5cVybqj4zxyMAIgXdHmU9r_caqJ2Ow8aZeJGx8haQh2VxM04d084hhN6bDIFGQ6Avh6miTslSZtQrMKL46mnI_8-WjA98okY2ChACmsbgSh7cL7J0YQamdVsZt6rEe7xQQjSpw_Ym1uHUydzPWxQrlR8WLOaWbBUNuZSwRS4ElcCj96_OUufPW976yC-RA",
  },
];

// ─── Classic Reels ────────────────────────────────────────────────────────────

export const classicReels: ClassicReel[] = [
  {
    id: "r1",
    title: "1983 World Cup",
    isRecording: true,
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBmWUUbPYc5OhZrfcL7AhcESsn83vMEuqQUJElh4vYJ0bv1yBuI90358wlqMgNtRcnoCgTEcEMhigwkQLheYU0hZVOihdBwZji60XiUIPz2_xbKTnvycQzgv4EHomyFdSP1WVdbaSqNzG-0Yyl9UQqJCSWrl5L4i3-yHY_rS7V0l0UmIkarc2bl4jgn5DxCb4iSXCAFUhV41sFiwtMs7-1yZiAukiI9JjNkTPojKt9uIKdtGYJQhImNcqh6cBDb3UuhxiLl8YEyS4w",
  },
  {
    id: "r2",
    title: "Color Broadcast",
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDZO5REsKLWtORCiry-BVy_8EoXAk5_8nKZxmceDQtmtXb69fPLk0OaiYWYCeYrTTUO26un11yOhdGI5a6pTTLqT2pFFTzWUqGzC3AsbISZio_0WgtZG-Tj_7MymblTAEOJunDwAqNVKm9pnHTrhe1kIdIvNCSxGMsJcTLaNaajgIVnaUqaKS0CUbt5P_6RmfIATFds5ZfVvv4AiEoakQc0VPFSCBE8iusU9XITgyDu009g4FDMKP_Yf4MC4OB3DQ__oslROog1H1M",
  },
  {
    id: "r3",
    title: "I-Day 1990",
    isRecording: true,
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAbg3i4Volnpp-sP2kbbEmynG3db1ce0D92A0AzJQOEc_5sbxQj8VnoUTVNNBvOwpe0WUS43-ZFkgxIxji3zmG2vy9S1KCwnrRZJ-uNE9eG8Bj3QEqoMoPU6m3Ff-pWZ2zzpbgEu6uEGKxt8EtnVwE9B9LgUeoWPeTbjK23tEvFhGTu-tKFqP85Y6wl4IKDT6hleq-A2uGmYR5g8xjTZuRRdjF1r6OiAnVOebY8WW_6iwyvcVPk-HUHEWxMl5_2oZST9qpCnoucMas",
  },
  {
    id: "r4",
    title: "Rakesh Sharma",
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCIeRhGkDNjEV4mazcEOxT_jxguZBjIOJ2wYCvTjGJPUIpgpuMEudXyjPZvIyReBfrZtyFiuFrOenwZvbr8GtY3AtlfW0uL26QQsHDOval82JT8GfepZ5DbufRTQoDkAsNqMVIRpvP1E1lBKEytwC6JnjWbdv7Wp6tfQTUHKnt98RUKu6pdSCRmpUKUxc9M4u6_ChdXJn3ACAMTHLxuB_2K__xzy06UgcB-I1FIyQZ-oWsjcShAyQTB5BZ3g365Om9e8ChrZXpfqEc",
  },
];

// ─── Trending Shows ───────────────────────────────────────────────────────────

export const trendingShows = [
  { slug: "chitrahaar", title: "Chitrahaar", genre: "Musical", duration: "45m", badge: "NEW",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNDwp89EYZpt3brJdy2G1_QM_SdJYXVTAlZV_aIDOPBoigNlvQ-k1-zXKuvFgttcECF9mk-hse7Fn-kxYa2cBfhe0hwczDTg0tigx_bVKhcznoZHvT74ngVtyQX4Zzovmg_ncPHandEh5IS5CA_uEOv8AQZ7B7xMLdjmP-hkkXnPbptApvpL_mMYxtTLwBIqw7Aam3Ll68tWTndPeVFD92CLYheR_hz3O3CUjAbD128d0BPbCEqNRH8LOIyd3LMZ87-JeAuPVcKKI" },
  { slug: "rangoli", title: "Rangoli", genre: "Culture", duration: "1h 20m", badge: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPDl8uzs5NSX2XwC5hIvqmiZgSGTCCg3t_O_us1s2lJEv_gYoXt40gMvExECR5wxMxnkBHijsREsCxOzVOlM1TxpW4gqHXaWn_sjx0VvyUATHmd8gMYLOrg8rtA0xzuPlv7Hj0TQEuh1Fz7PtEmUhNqDNoTZp3peiONKoEl3MfjLk-lVjcf-OOppr2_9D3d6czWBItqoULIgQAbr-fR_VtKAvbUE_8qVrtET9swEwDbx2jzMKo0ZajVEZoZF_qJuKXSTDdmkcAvCk" },
  { slug: "krishi-darshan", title: "Krishi Darshan", genre: "Agriculture", duration: "30m", badge: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAtfXWRcLbVp7QLUyn-qchVUx9iPa3qM7VC255watE96fwWMADyHgzApPRF1uqURWmxD3P0FKarOlwHX_jahpCgUyvYoV0GJfN11cEJEEBX0sI1SmJuXf0oSim0wcaAwIyxMQ4q3JAwmCentaNjdBoFaWVF8mBa1ub3-56VjNpUSbzAvL3YAH3K6qg9Ck_-FmNvmKnu_R74wR_iTwAPTyp6jJi2iQbpDBVA46slax1RkGgDlE44DidljROXFIILVDoxTH7x2iaVeEk" },
  { slug: "bharat-ki-shaan", title: "Bharat Ki Shaan", genre: "Documentary", duration: "55m", badge: "Science",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCARX5fTXiR22chcxyiAzzZp9wDgk0AP52GjlO1GEZyZIHmIJ8fHhVkt7KXs1GaQOViJ4JNlIgvB5nxP0pwPoGZ1BweGUTiR1hOfVx3IXsW04xHPxbFUQ87TtiOur7cYAuy_4023FOQkPFZ2ztthaQ63YfM63KbmU2K5TCvo8GRkwTeh7ZRpMftgdKD6OfLBe8-Y4I0OoQna2xElPnKiCqB46f46at-R7e_IrHFSn7TXugalAtEty4qPR-XBUcTI6S0wUdzuhb-a_Q" },
  { slug: "surabhi", title: "Surabhi", genre: "Anthology", duration: "1h", badge: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCU9AED1m5Jg25auczO8PM9vHzb9ir3MF6o4z1SIdvzEqyW5huaHFwcr_xweAXG9d16ixuaOI4nikJxNVgsf5SLWxWktq_ewYvfQjVns6sdEZmm073UfeRiUt8T70TyvMOMzSKRW7RSKhDd4X41T_slr9LfTpVztl6SaJiJnO7mckuco3ki4bBfdZ3ByGjnu9N_m_Tn5MgXkdQHVaNIC0d1sF4HlGsWMJ8TVViQP6MT1POeWoqH2TDiJ6tchZP_Fb8SYD52MHClYQo" },
  { slug: "fauji", title: "Fauji", genre: "Drama", duration: "40m", badge: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQtqrX3AnA2YYaSg-bbiSbiod136Zm4QFw38Js5TiER-Qn8suOuzSw-DWw1QPfeUti1RipKV0-JptDFvI6wcuFqMcG-1nT4olPiV4DJJJCA_XHBUG-mQsTZYAkveZoEieUXhf4M9a0xy1uvwRNy72N3MxlRaEeL7RPzQ6BQ6IvcL1GDK4u_MK9JcnZ6xrLvUazr-nJ0D11pJezoCkDWAIGgxcZ1J9dV8ocA3zk35vO2vKvsQyUcOhibRxewPJFrhzUa6HEZgtjlc8" },
];
