import type { Meta, StoryObj } from "@storybook/react";
import BajajMainContent from "../../../apps/Bajaj/src/components/MainContent";

const meta = {
  title: "Bajaj MainContent",
  component: BajajMainContent,
} satisfies Meta<typeof BajajMainContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args:{
        brand: "Bajaj",
        headline: "Bajaj-Auto",
        subline: "Experience the thrill",
        accentColor: "#003087"
    }
};