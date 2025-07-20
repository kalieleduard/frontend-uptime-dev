import { SimpleTooltip } from "@rio-cloud/rio-uikit"

interface IUptimeTooltipProps {
    content: string | React.ReactNode
    placement?: "top" | "bottom" | "left" | "right"
}

export const UptimeTooltip = ({ content, placement = "top" }: IUptimeTooltipProps) => {
    return (
        <SimpleTooltip content={content} placement={placement}>
            {content}
        </SimpleTooltip>
    )
}