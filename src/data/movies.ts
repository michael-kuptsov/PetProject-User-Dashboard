import type { Movie } from "../types/movie";

const movies: Movie[] = [
  {
    id: 1,
    title: "Constantine",
    description:
      "John Constantine, a supernatural detective, struggles with his own demons while battling dark forces.",
    year: 2005,
    posterUrl:
      "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/4486454/73e1c12a-7b14-408f-b5e9-b01765b29d36/300x450",
    genre: ["Action", "Sci-Fi", "Fantasy", "Thriller"],
    actors: ["Keanu Reeves", "Peter Stormare", "Rachel Weisz", "Shia LaBeouf"],
    rating: 8.8,
  },
  {
    id: 2,
    title: "The Day After Tomorrow",
    description: "A climatologist tries to save the world from a sudden global ice age.",
    year: 2004,
    posterUrl:
      "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1900788/881422db-78bc-40c5-a5e1-e7c3ebbd62d7/300x450",
    genre: ["Action", "Adventure", "Sci-Fi", "Thriller"],
    actors: ["Dennis Quaid", "Jake Gyllenhaal", "Emmy Rossum", "Sela Ward"],
    rating: 7.2,
  },
  {
    id: 3,
    title: "1 + 1",
    description: "A wealthy quadriplegic hires a young man from the projects to be his caregiver.",
    year: 2011,
    posterUrl:
      "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/10900341/caf9f155-1a19-42f1-a0f3-9c8773e9083e/300x450",
    genre: ["Biography", "Comedy", "Drama", "Romance"],
    actors: ["François Cluzet", "Omar Sy", "Anne Le Ny", "Audrey Fleurot"],
    rating: 8.9,
  },
  {
    id: 4,
    title: "District 9",
    description:
      "A government agent becomes exposed to alien biotechnology and must protect the extraterrestrial population.",
    year: 2009,
    posterUrl:
      "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/6201401/53cfa3bf-8ddb-4a9d-84b7-0fdb337c8999/300x450",
    genre: ["Action", "Sci-Fi", "Thriller"],
    actors: ["Sharlto Copley", "Jason Cope", "David James", "Vanessa Haywood"],
    rating: 8.0,
  },
  {
    id: 5,
    title: "Saw",
    description:
      "Two strangers wake up in a room and discover they are part of a deadly game orchestrated by the Jigsaw killer.",
    year: 2004,
    posterUrl:
      "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/10c416d0-8669-4fd4-8288-971111519931/300x450",
    genre: ["Horror", "Mystery", "Thriller"],
    actors: ["Cary Elwes", "Leigh Whannell", "Danny Glover", "Monica Potter"],
    rating: 7.6,
  },
  {
    id: 6,
    title: "Avatar",
    description:
      "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.",
    year: 2009,
    posterUrl:
      "https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1599028/4adf61aa-3cb7-4381-9245-523971e5b4c8/300x450",
    genre: ["Action", "Adventure", "Fantasy", "Sci-Fi"],
    actors: ["Sam Worthington", "Zoe Saldana", "Sigourney Weaver", "Stephen Lang"],
    rating: 7.8,
  },
];

export default movies;
