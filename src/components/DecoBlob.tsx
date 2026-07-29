interface DecoBlobProps {
    size: string;
    position: string;
    color: string;
}

export default function DecoBlob({ size, position, color }: DecoBlobProps) {
    return (
        <div
            className={`absolute ${size} ${position} rounded-full filter blur-[80px] pointer-events-none opacity-[0.06] ${color}`}
        />
    );
}
