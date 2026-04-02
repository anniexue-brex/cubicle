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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Settings,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  ShieldCheck,
  Activity,
  BarChart3,
  Zap,
} from "lucide-react";

const ratings = [
  { label: "AAA", value: 10, pct: 95 },
  { label: "AA", value: 10, pct: 88 },
  { label: "A", value: 10, pct: 76 },
  { label: "BBB", value: 10, pct: 64 },
  { label: "BB", value: 10, pct: 52 },
  { label: "B", value: 10, pct: 40 },
  { label: "CCC", value: 10, pct: 28 },
  { label: "CC", value: 10, pct: 18 },
  { label: "C", value: 10, pct: 10 },
  { label: "D", value: 10, pct: 4 },
];

const riskLevels = [
  { label: "Zero", pct: 82 },
  { label: "Low", pct: 68 },
  { label: "Medium", pct: 45 },
  { label: "High", pct: 12 },
];

const pastDue = [
  { label: "Current", pct: 91 },
  { label: "1–15", pct: 78 },
  { label: "16–30", pct: 42 },
  { label: "31–60", pct: 22 },
  { label: "61–90", pct: 11 },
  { label: "90+", pct: 5 },
];

const tabs = ["Overview", "Sheets", "Trends", "Migration", "Risk Analysis", "Stress Test"];

export default function AtlasPage() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Atlas</h1>
          <p className="text-muted-foreground text-xs">
            Risk intelligence platform — portfolio overview
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Settings size={16} />
            Settings
          </Button>
        </div>
      </div>

      <div className="flex gap-1 border-b">
        {tabs.map((tab, i) => (
          <button
            key={tab}
            className={`px-3 py-2 text-xs font-medium transition-colors border-b-2 -mb-px ${
              i === 0
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-primary"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Exposure</CardTitle>
            <TrendingUp size={14} className="text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">$4.2B</div>
            <p className="text-xs text-emerald-600 mt-1">+2.1% this quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Expected Loss</CardTitle>
            <AlertTriangle size={14} className="text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">$18.7M</div>
            <p className="text-xs text-red-500 mt-1">+0.4% vs prior</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">Avg PD</CardTitle>
            <Activity size={14} className="text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">1.82%</div>
            <p className="text-xs text-muted-foreground mt-1">Stable</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-muted-foreground">EL Rate</CardTitle>
            <ShieldCheck size={14} className="text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold">0.45%</div>
            <p className="text-xs text-emerald-600 mt-1">Within threshold</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted-foreground">Accounts</p>
            <p className="text-lg font-bold mt-1">12,847</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted-foreground">Utilization</p>
            <p className="text-lg font-bold mt-1">67.3%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted-foreground">DPD 90+</p>
            <p className="text-lg font-bold mt-1">0.8%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <p className="text-xs text-muted-foreground">Total Limit</p>
            <p className="text-lg font-bold mt-1">$6.2B</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Portfolio Trends</CardTitle>
          <div className="flex gap-1">
            {["MTD", "QTD", "YTD", "TTM", "1Y", "2Y"].map((period, i) => (
              <Button
                key={period}
                variant={i === 2 ? "default" : "ghost"}
                size="sm"
                className="h-7 px-2.5 text-xs"
              >
                {period}
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-1.5 h-[160px]">
            {[45, 52, 48, 55, 60, 58, 62, 65, 60, 68, 72, 70, 75, 78, 74, 80, 82, 79, 85, 88, 84, 90, 87, 92].map(
              (h, i) => (
                <div key={i} className="flex-1">
                  <div
                    className="w-full bg-primary/20 hover:bg-primary/40 transition-colors"
                    style={{ height: `${h}%` }}
                  />
                </div>
              ),
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Exposure by PD Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60px]">Rating</TableHead>
                  <TableHead>Distribution</TableHead>
                  <TableHead className="w-[60px] text-right">$B</TableHead>
                  <TableHead className="w-[60px] text-right">%</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ratings.map((r) => (
                  <TableRow key={r.label}>
                    <TableCell>
                      <span className="font-mono font-medium">{r.label}</span>
                    </TableCell>
                    <TableCell>
                      <div className="h-1 rounded-full bg-accent w-full">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${r.pct}%`, opacity: 0.2 + (r.pct / 100) * 0.8 }}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-right">{r.value}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{r.pct}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Exposure by Risk Level</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-between">
            {riskLevels.map((level) => (
              <div key={level.label} className="space-y-1 py-3 first:pt-0 last:pb-0">
                <div className="flex justify-between text-xs">
                  <span className="font-medium">{level.label}</span>
                  <span className="text-muted-foreground">{level.pct}%</span>
                </div>
                <div className="h-1 rounded-full bg-accent">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${level.pct}%`, opacity: 0.2 + (level.pct / 100) * 0.8 }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Days Past Due Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            {pastDue.map((item) => (
              <div key={item.label} className="space-y-1 py-3 first:pt-0 last:pb-0">
                <div className="flex justify-between text-xs">
                  <span className="font-medium">{item.label}</span>
                  <div className="flex gap-3">
                    <span>{item.pct}</span>
                    <span className="text-muted-foreground">{(item.pct * 0.1).toFixed(1)}%</span>
                  </div>
                </div>
                <div className="h-1 rounded-full bg-accent">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${item.pct}%`, opacity: 0.2 + (item.pct / 100) * 0.8 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
