import { Box, Text, render, useApp } from "ink"
import { Page, Select, TextInput, colors, useAppKeys } from "@kud/ink-ui"
import type { SelectOption } from "@kud/ink-ui"
import React from "react"

const PAGE = { title: "diapo", icon: "▤" } as const

type ChoiceProps<T extends string> = {
  message: string
  options: SelectOption<T>[]
  onAnswer: (value: T) => void
}

const Choice = <T extends string>({
  message,
  options,
  onAnswer,
}: ChoiceProps<T>) => {
  const { exit } = useApp()
  useAppKeys({ onQuit: exit })
  const submit = (value: T) => {
    onAnswer(value)
    exit()
  }
  return (
    <Page
      {...PAGE}
      hints={[
        ["↑↓", "move"],
        ["⏎", "choose"],
        ["q", "quit"],
      ]}
    >
      <Box flexDirection="column">
        <Text color={colors.accent}>{message}</Text>
        <Select options={options} onSubmit={submit} />
      </Box>
    </Page>
  )
}

export const choose = async <T extends string>(
  message: string,
  options: SelectOption<T>[],
): Promise<T | null> => {
  let answer: T | null = null
  const app = render(
    <Choice
      message={message}
      options={options}
      onAnswer={(value) => {
        answer = value
      }}
    />,
  )
  await app.waitUntilExit()
  return answer
}

type AskProps = {
  message: string
  defaultValue?: string
  onAnswer: (value: string | null) => void
}

const Ask = ({ message, defaultValue, onAnswer }: AskProps) => {
  const { exit } = useApp()
  const finish = (value: string | null) => {
    onAnswer(value)
    exit()
  }
  return (
    <Page
      {...PAGE}
      hints={[
        ["⏎", "confirm"],
        ["esc", "cancel"],
      ]}
    >
      <Box flexDirection="column">
        <Text color={colors.accent}>{message}</Text>
        <TextInput
          defaultValue={defaultValue}
          onSubmit={(value) => finish(value)}
          onCancel={() => finish(null)}
        />
      </Box>
    </Page>
  )
}

export const ask = async (
  message: string,
  defaultValue?: string,
): Promise<string | null> => {
  let answer: string | null = null
  const app = render(
    <Ask
      message={message}
      defaultValue={defaultValue}
      onAnswer={(value) => {
        answer = value
      }}
    />,
  )
  await app.waitUntilExit()
  return answer
}
