
export const CHARACTERS = [
    'A', 'B', 'C', 'D', 'E', 'F', "G", "H", "I", "J", "K",
    "L", "M", "N", "O", "P", , "Q", "R", "S", "T", "U",
];

export const charToNum = (chr: string) => {
    chr = chr.toUpperCase()
    return CHARACTERS.findIndex(c => c === chr)
}

