import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("reports", "routes/reports.tsx"),
    route("cards", "routes/cards.tsx"),
] satisfies RouteConfig;
