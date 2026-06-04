import express from "express"
import type { Request, Response } from "express"
import { Game } from "../models/Game.js"

const router = express.Router()

const games: Game[] = [
  new Game("Minecraft", "Sandbox", 2011),
  new Game("Skyrim", "RPG", 2011),
  new Game("Red Dead Redemption 2", "Open World", 2018),
  new Game("Cities Skylines", "Simulation", 2015),
  new Game("Assassin's Creed Shadows", "Action Adventure", 2025),
  new Game("Grand Theft Auto V", "Open World", 2013),
  new Game("Assassin's Creed IV: Black Flag", "Action Adventure", 2013),
  new Game("Assassin's Creed III", "Action Adventure", 2012),
  new Game("Call of Duty Black Ops 2", "Shooter", 2012),
  new Game("Palworld", "Survival", 2024),
  new Game("The Sims 3", "Life Simulation", 2009),
  new Game("Planet Zoo", "Simulation", 2019),
  new Game("It Takes Two", "Co-op Adventure", 2021),
  new Game("Split Fiction", "Co-op Adventure", 2025),
  new Game("A Way Out", "Co-op Adventure", 2018),
  new Game("The Last of Us Part I", "Action Adventure", 2022),
  new Game("The Last of Us Part II", "Action Adventure", 2020)
]

router.get("/", (req: Request, res: Response) => {
  const search = req.query.search
  const sort = req.query.sort
  let filteredGames = games

  if (search) {
    filteredGames = filteredGames.filter((g) =>
      g.title.toLowerCase().includes(search.toString().toLowerCase())
    )
  }

  if (sort === "asc") {
    filteredGames = filteredGames.sort((a, b) =>
      a.title.toLowerCase() > b.title.toLowerCase() ? 1 : -1
    )
  }

  if (sort === "desc") {
    filteredGames = filteredGames.sort((a, b) =>
      a.title.toLowerCase() < b.title.toLowerCase() ? 1 : -1
    )
  }

  res.json(filteredGames)
})

router.post("/", (req: Request, res: Response) => {
  const newGame = new Game(req.body.title, req.body.genre, req.body.releaseYear)
  games.push(newGame)
  res.status(201).json(newGame)
})

router.delete("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const index = games.findIndex((g) => g.id === id)
  if (index === -1) {
    res.status(404).json({ message: "Game not found" })
    return
  }
  games.splice(index, 1)
  res.json({ message: "Game deleted" })
})

router.patch("/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id)
  const game = games.find((g) => g.id === id)
  if (!game) {
    res.status(404).json({ message: "Game not found" })
    return
  }
  game.completed = !game.completed
  res.json(game)
})

export default router