import type { LucideIcon } from "@/lib/icons";
import {
  Bell,
  BowlFood,
  Coffee,
  DollarSign,
  Dress,
  FlowerLotus,
  Home,
  Lightbulb,
  Palette,
  ShoppingBag,
  TrendingUp,
  Users,
  Zap,
  Package,
} from "@/lib/icons";

export type ProductIconKey =
  | "fashion"
  | "food_bev"
  | "beauty"
  | "home_living"
  | "wellness"
  | "accessories"
  | "street_food"
  | "crafts";

export type NotificationIconKey =
  | "alert"
  | "revenue"
  | "trend"
  | "payout"
  | "collaboration"
  | "automation";

export type PredictionIconKey = "demand_surge" | "product_trend" | "price_optimization";

const productIcons: Record<ProductIconKey, LucideIcon> = {
  fashion: Dress,
  food_bev: Coffee,
  beauty: Lightbulb,
  home_living: Home,
  wellness: FlowerLotus,
  accessories: ShoppingBag,
  street_food: BowlFood,
  crafts: Palette,
};

const notificationIcons: Record<NotificationIconKey, LucideIcon> = {
  alert: Bell,
  revenue: DollarSign,
  trend: TrendingUp,
  payout: DollarSign,
  collaboration: Users,
  automation: Zap,
};

const predictionIcons: Record<PredictionIconKey, LucideIcon> = {
  demand_surge: TrendingUp,
  product_trend: Coffee,
  price_optimization: Lightbulb,
};

function renderIcon(Icon: LucideIcon, className: string) {
  return <Icon className={className} aria-hidden="true" />;
}

export function renderProductIcon(icon: ProductIconKey, className: string) {
  return renderIcon(productIcons[icon] ?? Package, className);
}

export function renderNotificationIcon(icon: NotificationIconKey, className: string) {
  return renderIcon(notificationIcons[icon] ?? Bell, className);
}

export function renderPredictionIcon(icon: PredictionIconKey, className: string) {
  return renderIcon(predictionIcons[icon] ?? TrendingUp, className);
}
