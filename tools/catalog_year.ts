// The year of a program from its catalog description: from the line «Автор: …, 1989.»,
// or from a short first line such as «Рига, 1987». The year of a port («Автор версии
// для РК», «Автор порта») isn't the year of the program, and neither is that of an
// article in «Радио».
export function program_year(description: string): number | undefined {
    const lines = description.split("\n").map((line) => line.replace(/<[^>]*>/g, " ").trim());
    const author = lines.find((line) => /^(Автор|\(C\))/i.test(line));
    const line = author ?? lines[0] ?? "";
    if (/верси[ия] для|Автор порта|Автор изменений|«Радио»/.test(line)) return undefined;
    if (!author && line.length > 60) return undefined;
    const year = line.match(/(?<!\d)(19[789]\d|20[0-4]\d)(?!\d)/);
    return year ? Number(year[1]) : undefined;
}
