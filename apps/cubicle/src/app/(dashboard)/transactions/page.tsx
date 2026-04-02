import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Search,
  SlidersHorizontal,
  Settings2,
  Plus,
  Clock,
  MoreHorizontal,
} from "lucide-react";

const works = [
  {
    year: "1503",
    title: "Mona Lisa",
    artist: "Leonardo da Vinci",
    medium: "Oil on poplar",
    period: { name: "Renaissance", color: "bg-amber-500" },
    location: "Louvre, Paris",
    status: "On display",
  },
  {
    year: "1889",
    title: "The Starry Night",
    artist: "Vincent van Gogh",
    medium: "Oil on canvas",
    period: { name: "Post-Impr.", color: "bg-blue-500" },
    location: "MoMA, New York",
    status: null,
  },
  {
    year: "1893",
    title: "The Scream",
    artist: "Edvard Munch",
    medium: "Tempera on cardboard",
    period: { name: "Expression.", color: "bg-red-400" },
    location: "National Gallery, Oslo",
    status: null,
  },
  {
    year: "1665",
    title: "Girl with a Pearl Earring",
    artist: "Johannes Vermeer",
    medium: "Oil on canvas",
    period: { name: "Baroque", color: "bg-violet-500" },
    location: "Mauritshuis, The Hague",
    status: "On loan",
  },
  {
    year: "1830",
    title: "Liberty Leading the People",
    artist: "Eugène Delacroix",
    medium: "Oil on canvas",
    period: { name: "Romantic", color: "bg-rose-500" },
    location: "Louvre, Paris",
    status: null,
  },
  {
    year: "1434",
    title: "The Arnolfini Portrait",
    artist: "Jan van Eyck",
    medium: "Oil on oak",
    period: { name: "Northern Ren.", color: "bg-amber-500" },
    location: "National Gallery, London",
    status: null,
  },
  {
    year: "1872",
    title: "Impression, Sunrise",
    artist: "Claude Monet",
    medium: "Oil on canvas",
    period: { name: "Impress.", color: "bg-sky-500" },
    location: "Musée Marmottan, Paris",
    status: null,
  },
  {
    year: "1907",
    title: "Les Demoiselles d'Avignon",
    artist: "Pablo Picasso",
    medium: "Oil on canvas",
    period: { name: "Cubism", color: "bg-orange-400" },
    location: "MoMA, New York",
    status: "Restoration",
  },
  {
    year: "1510",
    title: "The Creation of Adam",
    artist: "Michelangelo",
    medium: "Fresco",
    period: { name: "Renaissance", color: "bg-amber-500" },
    location: "Sistine Chapel, Vatican",
    status: null,
  },
  {
    year: "1888",
    title: "Sunflowers",
    artist: "Vincent van Gogh",
    medium: "Oil on canvas",
    period: { name: "Post-Impr.", color: "bg-blue-500" },
    location: "National Gallery, London",
    status: null,
  },
  {
    year: "1820",
    title: "Ode to a Nightingale",
    artist: "John Keats",
    medium: "Ink on paper",
    period: { name: "Romantic", color: "bg-rose-500" },
    location: "British Library, London",
    status: null,
  },
  {
    year: "1320",
    title: "Divine Comedy",
    artist: "Dante Alighieri",
    medium: "Illuminated manuscript",
    period: { name: "Medieval", color: "bg-stone-500" },
    location: "Biblioteca Medicea, Florence",
    status: "Fragile",
  },
  {
    year: "1937",
    title: "Guernica",
    artist: "Pablo Picasso",
    medium: "Oil on canvas",
    period: { name: "Cubism", color: "bg-orange-400" },
    location: "Museo Reina Sofía, Madrid",
    status: null,
  },
  {
    year: "1904",
    title: "The Thinker",
    artist: "Auguste Rodin",
    medium: "Bronze",
    period: { name: "Modern", color: "bg-emerald-500" },
    location: "Musée Rodin, Paris",
    status: null,
  },
  {
    year: "1485",
    title: "The Birth of Venus",
    artist: "Sandro Botticelli",
    medium: "Tempera on canvas",
    period: { name: "Renaissance", color: "bg-amber-500" },
    location: "Uffizi Gallery, Florence",
    status: null,
  },
];

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search the collection..."
            className="pl-9 h-9"
          />
        </div>
        <Button variant="outline" size="sm">
          <SlidersHorizontal size={16} />
        </Button>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" size="icon" className="h-9 w-9">
            <Settings2 size={16} />
          </Button>
          <Button size="icon" className="h-9 w-9">
            <Plus size={16} />
          </Button>
        </div>
      </div>

      <div className="border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[40px]">
                <Checkbox />
              </TableHead>
              <TableHead className="w-[70px]">Year</TableHead>
              <TableHead className="min-w-[200px]">Title</TableHead>
              <TableHead className="w-[180px]">Artist</TableHead>
              <TableHead className="w-[160px]">Medium</TableHead>
              <TableHead className="w-[120px]">Period</TableHead>
              <TableHead className="w-[200px]">Location</TableHead>
              <TableHead className="w-[100px]">Status</TableHead>
              <TableHead className="w-[60px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {works.map((work, i) => (
              <TableRow key={i} className="group">
                <TableCell>
                  <Checkbox />
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{work.year}</TableCell>
                <TableCell>
                  <span className="text-sm font-medium">{work.title}</span>
                </TableCell>
                <TableCell className="text-sm">{work.artist}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{work.medium}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2.5 h-2.5 rounded-sm ${work.period.color}`}
                    />
                    <span className="text-sm">{work.period.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{work.location}</TableCell>
                <TableCell>
                  {work.status && (
                    <Badge variant="outline" className="text-xs font-normal">
                      {work.status}
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                    >
                      <Clock size={14} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                    >
                      <MoreHorizontal size={14} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
