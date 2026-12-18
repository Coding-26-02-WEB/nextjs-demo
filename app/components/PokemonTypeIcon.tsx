import {
    Anvil,
    Brain,
    Bug,
    CircleDot,
    CircleHelp,
    Droplet,
    Eclipse,
    Feather,
    Flame,
    FlaskConical,
    Ghost,
    HandFist,
    Layers,
    Leaf,
    Moon,
    Mountain,
    Origami,
    Snowflake,
    Sparkles,
    Star,
    Zap,
    type LucideIcon,
} from "lucide-react";

const typeIcons: Record<string, LucideIcon> = {
    normal: CircleDot,
    fire: Flame,
    water: Droplet,
    electric: Zap,
    grass: Leaf,
    ice: Snowflake,
    fighting: HandFist,
    poison: FlaskConical,
    ground: Layers,
    flying: Feather,
    psychic: Brain,
    bug: Bug,
    rock: Mountain,
    ghost: Ghost,
    dragon: Origami,
    dark: Moon,
    steel: Anvil,
    fairy: Sparkles,
    stellar: Star,
    shadow: Eclipse,
    unknown: CircleHelp,
};

export default function PokemonTypeIcon({ type, size = 16 }: { type: string; size?: number }) {
    const Icon = Object.hasOwn(typeIcons, type) ? typeIcons[type] : CircleHelp;

    return <Icon size={size} aria-hidden="true" />;
}
