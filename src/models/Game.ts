export class Game {

  id: number
  title: string
  genre: string
  completed: boolean
  releaseYear: number

  constructor(
    title: string,
    genre: string,
    releaseYear: number
  ) {

    this.id = Math.floor(Math.random() * 1000)

    this.title = title

    this.genre = genre

    this.completed = false

    this.releaseYear = releaseYear

  }

}