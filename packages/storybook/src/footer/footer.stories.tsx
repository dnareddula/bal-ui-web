import type { Meta, StoryObj } from "@storybook/react";
import { Footer } from "@repo/component";

const meta = {
  title: "Footer",
  component: Footer,
  tags: ["autodocs"]
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bajaj: Story = {
  args: {
    brand: "Bajaj",
    accentColor: "#003087",
    tagline: "Experience the thrill",
    links: ["2 Wheeler", "3 Wheeler", "Shareholders"]
  }
};

export const KTM: Story = {
  args: {
    brand: "KTM",
    accentColor: "#ff6600",
    tagline: "Pure performance. pure adrenaline. pure ktm.",
    links: ["2 Wheeler", "3 Wheeler", "Shareholders"]
  }
};