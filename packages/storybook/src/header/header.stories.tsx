import type { Meta, StoryObj } from "@storybook/react";
import { Header } from "@repo/component";

const meta = {
  title: "Header",
  component: Header,
  tags: ["autodocs"]
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bajaj: Story = {
  args: {
    brand: "Bajaj",
    accentColor: "#003087"
  }
};

export const KTM: Story = {
  args: {
    brand: "KTM",
    accentColor: "#ff6600"
  }
};