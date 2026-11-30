import { Box, Text, render, useApp } from "ink"
import { ConfirmInput, Page, Select, colors, useAppKeys } from "@kud/ink-ui"
import React from "react"
import { deckLabel } from "../decks.js"
import type { Deck } from "../decks.js"

type PickerProps = {
  decks: Deck[]
  onPick: (deck: Deck) => void
}

const DeckPicker = ({ decks, onPick }: PickerProps) => {
  const { exit } = useApp()
  useAppKeys({ onQuit: exit })
  const options = decks.map((deck) => ({
    label: deckLabel(deck),
    value: deck.name,
  }))
  const pick = (name: string) => {
    const deck = decks.find((item) => item.name === name)
    if (deck) onPick(deck)
    exit()
  }
  return (
    <Page
      title="diapo"
      icon="▤"
      count={decks.length}
      noun="decks"
      hints={[
        ["↑↓", "move"],
        ["⏎", "choose"],
        ["q", "quit"],
      ]}
    >
      <Select options={options} onSubmit={pick} />
    </Page>
  )
}

type ConfirmProps = {
  deckName: string
  onAnswer: (confirmed: boolean) => void
}

const ConfirmDelete = ({ deckName, onAnswer }: ConfirmProps) => {
  const { exit } = useApp()
  const answer = (confirmed: boolean) => {
    onAnswer(confirmed)
    exit()
  }
  return (
    <Page
      title="diapo"
      icon="▤"
      hints={[
        ["y", "move to trash"],
        ["n", "cancel"],
      ]}
    >
      <Box flexDirection="column">
        <Text color={colors.warning}>Move deck "{deckName}" to the trash?</Text>
        <ConfirmInput
          defaultChoice="cancel"
          onConfirm={() => answer(true)}
          onCancel={() => answer(false)}
        />
      </Box>
    </Page>
  )
}

export const pickDeck = async (decks: Deck[]): Promise<Deck | null> => {
  let picked: Deck | null = null
  const app = render(
    <DeckPicker
      decks={decks}
      onPick={(deck) => {
        picked = deck
      }}
    />,
  )
  await app.waitUntilExit()
  return picked
}

export const confirmDelete = async (deckName: string): Promise<boolean> => {
  let confirmed = false
  const app = render(
    <ConfirmDelete
      deckName={deckName}
      onAnswer={(answer) => {
        confirmed = answer
      }}
    />,
  )
  await app.waitUntilExit()
  return confirmed
}
