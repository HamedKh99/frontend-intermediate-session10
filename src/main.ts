import './style.css'

export type Image = {
  readonly medium: string
  readonly original?: string
}

export type Rating = {
  average: number | null
}

export type Network = {
  name: string
}

export type Show = {
  readonly id: number
  name: string
  genres: string[]
  rating: Rating
  image: Image | null
  summary: string | null
  status?: string
  network?: Network | null
  webChannel?: Network | null
  premiered?: string | null
}

type WatchlistItem = Pick<Show, 'id' | 'name' | 'image' | 'rating' | 'genres'>

type ShowSummary = Omit<Show, 'summary' | 'image'>

export type Episode = {
  readonly id: number
  season: number
  number: number | null
  name: string
  airdate: string
}

export type CastCredit = {
  person: { name: string; image: Image | null }
  character: { name: string } | null
}

export type ShowDetail = {
  show: Show
  cast: CastCredit[]
  episodes: Episode[]
}

const shows: Show[] = [
  {
    id: 1,
    name: 'Breaking Bad',
    genres: ['Drama', 'Crime', 'Thriller'],
    rating: { average: 9.5 },
    image: {
      medium: 'https://static.tvmaze.com/uploads/images/medium_portrait/0/2400.jpg',
      original: 'https://static.tvmaze.com/uploads/images/original_untouched/0/2400.jpg',
    },
    summary: '<p>A high school chemistry teacher turned methamphetamine producer.</p>',
    status: 'Ended',
    network: { name: 'AMC' },
    webChannel: null,
    premiered: '2008-01-20',
  },
  {
    id: 2,
    name: 'Stranger Things',
    genres: ['Drama', 'Fantasy', 'Horror'],
    rating: { average: 8.8 },
    image: {
      medium: 'https://static.tvmaze.com/uploads/images/medium_portrait/200/501942.jpg',
      original: 'https://static.tvmaze.com/uploads/images/original_untouched/200/501942.jpg',
    },
    summary: '<p>A group of kids uncover supernatural mysteries in their small town.</p>',
    status: 'Running',
    network: null,
    webChannel: { name: 'Netflix' },
    premiered: '2016-07-15',
  },
  {
    id: 3,
    name: 'The Office',
    genres: ['Comedy'],
    rating: { average: null },
    image: null,
    summary: null,
    status: 'Ended',
    network: { name: 'NBC' },
    webChannel: null,
    premiered: '2005-03-24',
  },
]

const episodes: Episode[] = [
  {
    id: 101,
    season: 1,
    number: 1,
    name: 'Pilot',
    airdate: '2008-01-20',
  },
  {
    id: 102,
    season: 1,
    number: 2,
    name: 'Cat\'s in the Bag...',
    airdate: '2008-01-27',
  },
  {
    id: 103,
    season: 2,
    number: null,
    name: 'Special Recap',
    airdate: '2009-03-08',
  },
]

const cast: CastCredit[] = [
  {
    person: {
      name: 'Bryan Cranston',
      image: {
        medium: 'https://static.tvmaze.com/uploads/images/medium_portrait/0/2085.jpg',
      },
    },
    character: { name: 'Walter White' },
  },
  {
    person: {
      name: 'Aaron Paul',
      image: {
        medium: 'https://static.tvmaze.com/uploads/images/medium_portrait/0/2086.jpg',
      },
    },
    character: { name: 'Jesse Pinkman' },
  },
  {
    person: {
      name: 'Anna Gunn',
      image: null,
    },
    character: null,
  },
]

console.log(shows, episodes, cast)


// function getFirstShow(shows: Show[]): Show | undefined {
//   return shows[0];
// }

// function getFirstEpisode(episodes: Episode[]): Episode | undefined {
//   return episodes[0];
// }

// function getFirstCast(cast: CastCredit[]): CastCredit | undefined {
//   return cast[0];
// }


// function getFirst(items: any[]): any {
//   return items[0];
// }


function getFirst<T>(items: T[]): T | undefined {
  return items[0];
}

const firstShow = getFirst(shows);

const firstEpisode = getFirst(episodes);

const firstCast = getFirst(cast);

type HasId = {
  id: number,
}

function getById<T extends HasId>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}

// console.log(getById(shows, 2))
const showId2 = getById(shows, 2);

console.log(getById(episodes, 103))

// console.log(getById(cast, 2));


type Result<T> =
  | { status: 'success', data: T }
  | { status: 'error', message: string }

// type SearchResult =
//   | { status: 'success', data: Show[] }
//   | { status: 'error', message: string }


// type DetailResult =
//   | { status: 'success', data: ShowDetail }
//   | { status: 'error', message: string }


type SearchResult = Result<Show[]>

type DetailResult = Result<ShowDetail>


type ListOptions = Partial<{ limit: number, offset: number }>


type Handler = (payload: unknown) => void;


const listeners: Record<string, Handler[]> = {}


const bySeason: Record<number, Episode[]> = {
  1: [episodes[0], episodes[1]],
  2: [episodes[2]]
}


function createStore(): Record<string, Show> {
  return {
    a: shows[1]
  }
}

console.log(typeof createStore);

type storeType = ReturnType<typeof createStore>


const BASE = 'https://api.tvmaze.com'

const controller = new AbortController();

type SearchHit = {
  score: number,
  show: Show
}

export async function searchShows(query: string, signal: AbortSignal): Promise<Show[]> {
  const res = await fetch(`${BASE}/search/shows?q=${encodeURIComponent(query)}`, { signal })
  if (!res.ok) throw new Error(`Search failed (${res.status})`)
  const results = (await res.json()) as SearchHit[];
  return results.map((result) => result.show)
}