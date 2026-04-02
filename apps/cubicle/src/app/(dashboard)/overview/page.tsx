import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  Plus,
  BookOpen,
  Feather,
  Frame,
  Landmark,
  Palette,
  Scroll,
  Sparkles,
  Library,
} from "lucide-react";

function MetricCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
}: {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: React.ComponentType<{ size?: number; className?: string }>;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-xs font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon size={14} className="text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">
          <span className={trend === "up" ? "text-green-600" : "text-red-500"}>
            {trend === "up" ? "+" : ""}{change}
          </span>{" "}
          from last season
        </p>
      </CardContent>
    </Card>
  );
}

function RecentItem({
  name,
  detail,
  badge,
}: {
  name: string;
  detail: string;
  badge: string;
}) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
          <Feather size={14} />
        </div>
        <div>
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs text-muted-foreground">{detail}</p>
        </div>
      </div>
      <Badge variant="secondary">{badge}</Badge>
    </div>
  );
}

export default function OverviewPage() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">The Grand Collection</h1>
          <p className="text-muted-foreground text-xs">
            Whan that Aprille with his shoures soote. The droghte of March hath perced to the roote.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Calendar size={16} />
            This century
          </Button>
          <Button size="sm">
            <Plus size={16} />
            Acquire
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard
          title="Manuscripts"
          value="1,247"
          change="12 this month"
          trend="up"
          icon={Scroll}
        />
        <MetricCard
          title="Artworks"
          value="834"
          change="3 on loan"
          trend="down"
          icon={Frame}
        />
        <MetricCard
          title="Verses Composed"
          value="16,091"
          change="89 drafts pending"
          trend="up"
          icon={Feather}
        />
        <MetricCard
          title="Exhibitions"
          value="23"
          change="2 opening soon"
          trend="up"
          icon={Landmark}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-stretch">
        <Card className="lg:col-span-2 flex flex-col">
          <CardHeader>
            <CardTitle className="text-base">Acquisitions by era</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-end">
            <div className="flex items-end gap-2 h-[200px]">
              {[
                { h: 30, label: "Medieval" },
                { h: 55, label: "Gothic" },
                { h: 85, label: "Renais." },
                { h: 70, label: "Baroque" },
                { h: 45, label: "Rococo" },
                { h: 60, label: "Neoclas." },
                { h: 75, label: "Romantic" },
                { h: 50, label: "Realist" },
                { h: 90, label: "Impress." },
                { h: 65, label: "Modern" },
                { h: 40, label: "Contemp." },
                { h: 35, label: "Digital" },
              ].map((item, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full bg-primary/20"
                    style={{ height: `${item.h}%` }}
                  />
                  <span className="text-[9px] text-muted-foreground leading-tight text-center">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">By medium</CardTitle>
            <Badge variant="secondary">All time</Badge>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-between">
            {[
              { label: "Oil on canvas", pct: 38, color: "bg-primary" },
              { label: "Watercolour", pct: 22, color: "bg-primary/70" },
              { label: "Ink & manuscript", pct: 18, color: "bg-primary/50" },
              { label: "Sculpture", pct: 14, color: "bg-primary/30" },
              { label: "Mixed media", pct: 8, color: "bg-primary/15" },
            ].map((item) => (
              <div key={item.label} className="space-y-1 py-3 first:pt-0 last:pb-0">
                <div className="flex justify-between text-xs">
                  <span className="font-medium">{item.label}</span>
                  <span className="text-muted-foreground">{item.pct}%</span>
                </div>
                <div className="h-1 rounded-full bg-accent">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent acquisitions</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentItem
              name="Girl with a Pearl Earring"
              detail="Vermeer, c. 1665 — oil on canvas"
              badge="Painting"
            />
            <Separator />
            <RecentItem
              name="Ode to a Nightingale"
              detail="Keats, 1819 — original manuscript"
              badge="Poetry"
            />
            <Separator />
            <RecentItem
              name="The Thinker"
              detail="Rodin, 1904 — bronze cast"
              badge="Sculpture"
            />
            <Separator />
            <RecentItem
              name="Starry Night Over the Rhône"
              detail="van Gogh, 1888 — oil on canvas"
              badge="Painting"
            />
            <Separator />
            <RecentItem
              name="Divine Comedy, Inferno"
              detail="Dante, c. 1320 — illuminated copy"
              badge="Manuscript"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Quick actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="border rounded-lg py-4 flex flex-col items-center gap-2 cursor-pointer hover:bg-accent transition-colors">
              <BookOpen size={20} />
              <span className="text-xs font-medium">New catalogue</span>
            </div>
            <div className="border rounded-lg py-4 flex flex-col items-center gap-2 cursor-pointer hover:bg-accent transition-colors">
              <Sparkles size={20} />
              <span className="text-xs font-medium">Commission work</span>
            </div>
            <div className="border rounded-lg py-4 flex flex-col items-center gap-2 cursor-pointer hover:bg-accent transition-colors">
              <Library size={20} />
              <span className="text-xs font-medium">Browse archive</span>
            </div>
            <div className="border rounded-lg py-4 flex flex-col items-center gap-2 cursor-pointer hover:bg-accent transition-colors">
              <Palette size={20} />
              <span className="text-xs font-medium">Curate exhibition</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
