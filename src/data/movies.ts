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
    description:
      "A climatologist tries to save the world from a sudden global ice age.",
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
    description:
      "A wealthy quadriplegic hires a young man from the projects to be his caregiver.",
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
    actors: [
      "Sam Worthington",
      "Zoe Saldana",
      "Sigourney Weaver",
      "Stephen Lang",
    ],
    rating: 7.8,
  },
  // Additional seed movies. Ratings are illustrative, not live Kinopoisk ratings.
  {
    id: 7,
    title: "Interstellar",
    description:
      "An astronaut joins a mission through a wormhole to find a future home for humanity.",
    year: 2014,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1600647/430042eb-ee69-4818-aed0-a312400a26bf/360",
    genre: ["Sci-Fi", "Adventure", "Drama"],
    actors: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    rating: 8.7,
  },
  {
    id: 8,
    title: "Inception",
    description:
      "A team enters shared dreams to plant an idea while its leader confronts his past.",
    year: 2010,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1629390/8ab9a119-dd74-44f0-baec-0629797483d7/360",
    genre: ["Sci-Fi", "Action", "Thriller"],
    actors: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
    rating: 8.8,
  },
  {
    id: 9,
    title: "The Matrix",
    description:
      "A programmer discovers that his familiar world is a simulation and joins a rebellion.",
    year: 1999,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/4774061/cf1970bc-3f08-4e0e-a095-2fb57c3aa7c6/360",
    genre: ["Sci-Fi", "Action"],
    actors: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
    rating: 8.7,
  },
  {
    id: 10,
    title: "The Shawshank Redemption",
    description:
      "Two prisoners build an enduring friendship and hold on to hope inside Shawshank.",
    year: 1994,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1599028/0b76b2a2-d1c7-4f04-a284-80ff7bb709a4/360",
    genre: ["Drama"],
    actors: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
    rating: 9.3,
  },
  {
    id: 11,
    title: "The Green Mile",
    description:
      "A prison guard encounters a condemned man with an extraordinary gift.",
    year: 1999,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1599028/4057c4b8-8208-4a04-b169-26b0661453e3/360",
    genre: ["Drama", "Fantasy"],
    actors: ["Tom Hanks", "Michael Clarke Duncan", "David Morse"],
    rating: 8.6,
  },
  {
    id: 12,
    title: "Fight Club",
    description:
      "An exhausted office worker meets a charismatic stranger and starts an underground fight club.",
    year: 1999,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/16490236/495fb59a-bff1-4626-baba-bb392fede945/360",
    genre: ["Drama", "Thriller"],
    actors: ["Edward Norton", "Brad Pitt", "Helena Bonham Carter"],
    rating: 8.8,
  },
  {
    id: 13,
    title: "The Dark Knight",
    description:
      "Batman faces a criminal who turns Gotham into a test of its citizens and protectors.",
    year: 2008,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1599028/0fa5bf50-d5ad-446f-a599-b26d070c8b99/360",
    genre: ["Action", "Crime", "Drama"],
    actors: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
    rating: 9.0,
  },
  {
    id: 14,
    title: "The Prestige",
    description:
      "Rival stage magicians pursue increasingly dangerous secrets in their struggle for recognition.",
    year: 2006,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/0e1384ae-6367-4bba-9e5d-d91c6625371e/360",
    genre: ["Drama", "Mystery", "Thriller"],
    actors: ["Hugh Jackman", "Christian Bale", "Scarlett Johansson"],
    rating: 8.5,
  },
  {
    id: 15,
    title: "Shutter Island",
    description:
      "A marshal investigates a disappearance at an isolated psychiatric hospital.",
    year: 2010,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/4303601/617303b7-cfa7-4273-bd1d-63974bf68927/360",
    genre: ["Mystery", "Thriller"],
    actors: ["Leonardo DiCaprio", "Mark Ruffalo", "Ben Kingsley"],
    rating: 8.2,
  },
  {
    id: 16,
    title: "The Departed",
    description:
      "An undercover officer and a police mole race to uncover each other in Boston.",
    year: 2006,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1898899/f2c70176-43c8-4ca6-8f67-7119a2b73f19/360",
    genre: ["Crime", "Drama", "Thriller"],
    actors: ["Leonardo DiCaprio", "Matt Damon", "Jack Nicholson"],
    rating: 8.5,
  },
  {
    id: 17,
    title: "Se7en",
    description:
      "Two detectives follow a series of murders staged around the seven deadly sins.",
    year: 1995,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/9ce4716c-dd27-435b-8a3a-f833ad859052/360",
    genre: ["Crime", "Mystery", "Thriller"],
    actors: ["Morgan Freeman", "Brad Pitt", "Gwyneth Paltrow"],
    rating: 8.6,
  },
  {
    id: 18,
    title: "Gladiator",
    description:
      "A betrayed Roman general becomes a gladiator and seeks justice in the arena.",
    year: 2000,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1704946/555fec16-da10-46c3-bbfc-310feb1501b8/360",
    genre: ["Action", "Adventure", "Drama"],
    actors: ["Russell Crowe", "Joaquin Phoenix", "Connie Nielsen"],
    rating: 8.5,
  },
  {
    id: 19,
    title: "The Lord of the Rings: The Return of the King",
    description:
      "As armies defend Middle-earth, two hobbits approach the final stage of their journey.",
    year: 2003,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/4303601/e410c71f-baa1-4fe5-bb29-aedb4662f49b/360",
    genre: ["Fantasy", "Adventure", "Drama"],
    actors: ["Elijah Wood", "Viggo Mortensen", "Ian McKellen"],
    rating: 9.0,
  },
  {
    id: 20,
    title: "Pirates of the Caribbean: The Curse of the Black Pearl",
    description:
      "A blacksmith and an unpredictable pirate captain pursue a ship with a cursed crew.",
    year: 2003,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/d7e3dbd6-e4a9-4485-b751-d02f49825166/360",
    genre: ["Adventure", "Fantasy", "Action"],
    actors: ["Johnny Depp", "Orlando Bloom", "Keira Knightley"],
    rating: 8.1,
  },
  {
    id: 21,
    title: "Back to the Future",
    description:
      "A teenager travels to the past and must repair his family history to return home.",
    year: 1985,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1599028/73cf2ed0-fd52-47a2-9e26-74104360786a/360",
    genre: ["Sci-Fi", "Adventure", "Comedy"],
    actors: ["Michael J. Fox", "Christopher Lloyd", "Lea Thompson"],
    rating: 8.5,
  },
  {
    id: 22,
    title: "Terminator 2: Judgment Day",
    description:
      "A reprogrammed machine protects a boy whose future will shape humanity.",
    year: 1991,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/10592371/90c79b8e-7f7c-4c66-b477-361b627cf28b/360",
    genre: ["Sci-Fi", "Action", "Thriller"],
    actors: ["Arnold Schwarzenegger", "Linda Hamilton", "Edward Furlong"],
    rating: 8.6,
  },
  {
    id: 23,
    title: "Alien",
    description:
      "The crew of a commercial spacecraft encounters a deadly organism far from Earth.",
    year: 1979,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1704946/14af6019-b2fe-4e1e-bee5-334d9e472d94/360",
    genre: ["Sci-Fi", "Horror"],
    actors: ["Sigourney Weaver", "Tom Skerritt", "John Hurt"],
    rating: 8.5,
  },
  {
    id: 24,
    title: "Predator",
    description:
      "A rescue team in the jungle discovers that an unseen hunter is stalking it.",
    year: 1987,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/6201401/9f141ccb-d9e2-4a6c-b5dc-f71118ecd96d/360",
    genre: ["Sci-Fi", "Action", "Thriller"],
    actors: ["Arnold Schwarzenegger", "Carl Weathers", "Jesse Ventura"],
    rating: 7.8,
  },
  {
    id: 25,
    title: "Dune",
    description:
      "A young heir arrives on a desert planet at the center of an interstellar struggle.",
    year: 2021,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/4303601/9eb762d6-4cdd-464f-9937-aebf30067acc/360",
    genre: ["Sci-Fi", "Adventure", "Drama"],
    actors: ["Timothee Chalamet", "Rebecca Ferguson", "Oscar Isaac"],
    rating: 8.0,
  },
  {
    id: 26,
    title: "Mad Max: Fury Road",
    description:
      "Fugitives cross a desert wasteland while pursued by the forces of a ruthless ruler.",
    year: 2015,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1629390/72ba01f5-4cb3-49b6-9dd5-1edffe4411d5/360",
    genre: ["Action", "Adventure", "Sci-Fi"],
    actors: ["Tom Hardy", "Charlize Theron", "Nicholas Hoult"],
    rating: 8.1,
  },
  {
    id: 27,
    title: "The Martian",
    description:
      "An astronaut stranded on Mars uses science and ingenuity to survive until rescue.",
    year: 2015,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1900788/6f631486-e947-487d-94d6-41c2b5a8f5a0/360",
    genre: ["Sci-Fi", "Adventure", "Drama"],
    actors: ["Matt Damon", "Jessica Chastain", "Chiwetel Ejiofor"],
    rating: 8.0,
  },
  {
    id: 28,
    title: "Arrival",
    description:
      "A linguist tries to communicate with visitors whose language challenges her understanding of time.",
    year: 2016,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1900788/bb6366bb-5120-401c-80da-7be1ba6b25a1/360",
    genre: ["Sci-Fi", "Drama", "Mystery"],
    actors: ["Amy Adams", "Jeremy Renner", "Forest Whitaker"],
    rating: 7.9,
  },
  {
    id: 29,
    title: "Whiplash",
    description:
      "An ambitious jazz drummer studies under a demanding instructor who pushes him to extremes.",
    year: 2014,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/6201401/16af46be-bcfe-461e-af54-ff17b905b82e/360",
    genre: ["Drama", "Music"],
    actors: ["Miles Teller", "J. K. Simmons", "Paul Reiser"],
    rating: 8.5,
  },
  {
    id: 30,
    title: "Django Unchained",
    description:
      "A freed man joins a bounty hunter and sets out to rescue his wife.",
    year: 2012,
    posterUrl:
      "https://avatars.mds.yandex.net/get-kinopoisk-image/1898899/401c67e4-5047-42c2-8668-aeda39da529f/360",
    genre: ["Western", "Drama"],
    actors: ["Jamie Foxx", "Christoph Waltz", "Leonardo DiCaprio"],
    rating: 8.5,
  },
];

export default movies;
