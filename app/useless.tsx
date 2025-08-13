// "use client"

// import { useState } from "react"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Badge } from "@/components/ui/badge"
// import { Progress } from "@/components/ui/progress"
// import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
// import {
//   Bar,
//   BarChart,
//   Line,
//   LineChart,
//   Pie,
//   PieChart,
//   Cell,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   ResponsiveContainer,
// } from "recharts"
// import {
//   Plane,
//   TrendingUp,
//   TrendingDown,
//   Star,
//   Users,
//   BarChart3,
//   Award,
//   ThumbsUp,
//   ThumbsDown,
//   Activity,
// } from "lucide-react"

// export default function AirlineAnalyticsDashboard() {
//   const [selectedAirline, setSelectedAirline] = useState("all")
//   const [selectedTimeframe, setSelectedTimeframe] = useState("12months")

//   // Mock data - replace with your actual dataset insights
//   const overallStats = {
//     totalReviews: 45672,
//     avgRating: 3.7,
//     positiveReviews: 62.3,
//     negativeReviews: 23.1,
//     neutralReviews: 14.6,
//   }

//   const topAirlines = [
//     { name: "Singapore Airlines", rating: 4.6, reviews: 3421, trend: "up" },
//     { name: "Emirates", rating: 4.4, reviews: 2987, trend: "up" },
//     { name: "Qatar Airways", rating: 4.3, reviews: 2654, trend: "stable" },
//     { name: "ANA", rating: 4.2, reviews: 1876, trend: "up" },
//     { name: "Cathay Pacific", rating: 4.1, reviews: 2134, trend: "down" },
//   ]

//   const worstAirlines = [
//     { name: "Spirit Airlines", rating: 2.1, reviews: 4321, trend: "down" },
//     { name: "Frontier Airlines", rating: 2.3, reviews: 3654, trend: "down" },
//     { name: "Allegiant Air", rating: 2.4, reviews: 2987, trend: "stable" },
//     { name: "Ryanair", rating: 2.6, reviews: 5432, trend: "up" },
//     { name: "EasyJet", rating: 2.8, reviews: 3876, trend: "stable" },
//   ]

//   const serviceCategories = [
//     { category: "Seat Comfort", score: 72, trend: 5.2 },
//     { category: "Cabin Service", score: 78, trend: 3.1 },
//     { category: "Food & Beverage", score: 65, trend: -2.3 },
//     { category: "Entertainment", score: 81, trend: 8.7 },
//     { category: "Ground Service", score: 69, trend: 1.4 },
//     { category: "Value for Money", score: 58, trend: -4.1 },
//   ]

//   const monthlyTrends = [
//     { month: "Jan", satisfaction: 68, reviews: 3421, positive: 65, negative: 25, neutral: 10 },
//     { month: "Feb", satisfaction: 71, reviews: 3654, positive: 68, negative: 22, neutral: 10 },
//     { month: "Mar", satisfaction: 69, reviews: 4123, positive: 66, negative: 24, neutral: 10 },
//     { month: "Apr", satisfaction: 73, reviews: 3987, positive: 70, negative: 20, neutral: 10 },
//     { month: "May", satisfaction: 75, reviews: 4321, positive: 72, negative: 18, neutral: 10 },
//     { month: "Jun", satisfaction: 72, reviews: 4567, positive: 69, negative: 21, neutral: 10 },
//     { month: "Jul", satisfaction: 70, reviews: 5234, positive: 67, negative: 23, neutral: 10 },
//     { month: "Aug", satisfaction: 68, reviews: 5432, positive: 65, negative: 25, neutral: 10 },
//     { month: "Sep", satisfaction: 74, reviews: 4876, positive: 71, negative: 19, neutral: 10 },
//     { month: "Oct", satisfaction: 76, reviews: 4234, positive: 73, negative: 17, neutral: 10 },
//     { month: "Nov", satisfaction: 73, reviews: 3876, positive: 70, negative: 20, neutral: 10 },
//     { month: "Dec", satisfaction: 71, reviews: 3654, positive: 68, negative: 22, neutral: 10 },
//   ]

//   // Chart data
//   const airlineRatingsChart = [
//     { airline: "Singapore", rating: 4.6, reviews: 3421 },
//     { airline: "Emirates", rating: 4.4, reviews: 2987 },
//     { airline: "Qatar", rating: 4.3, reviews: 2654 },
//     { airline: "ANA", rating: 4.2, reviews: 1876 },
//     { airline: "Cathay", rating: 4.1, reviews: 2134 },
//     { airline: "Delta", rating: 3.8, reviews: 4567 },
//     { airline: "United", rating: 3.5, reviews: 5234 },
//     { airline: "American", rating: 3.3, reviews: 4876 },
//     { airline: "Spirit", rating: 2.1, reviews: 4321 },
//     { airline: "Frontier", rating: 2.3, reviews: 3654 },
//   ]

//   const sentimentDistribution = [
//     { name: "Positive", value: 62.3, color: "#10b981" },
//     { name: "Negative", value: 23.1, color: "#ef4444" },
//     { name: "Neutral", value: 14.6, color: "#f59e0b" },
//   ]

//   const serviceCategoryChart = serviceCategories.map((cat) => ({
//     category: cat.category.replace(" & ", "\n& "),
//     score: cat.score,
//     trend: cat.trend,
//   }))

//   const getTrendIcon = (trend: string) => {
//     switch (trend) {
//       case "up":
//         return <TrendingUp className="w-4 h-4 text-green-500" />
//       case "down":
//         return <TrendingDown className="w-4 h-4 text-red-500" />
//       default:
//         return <div className="w-4 h-4" />
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <div className="flex items-center justify-between">
//             <div>
//               <div className="flex items-center gap-3 mb-2">
//                 <div className="p-2 bg-blue-600 rounded-lg">
//                   <Plane className="w-6 h-6 text-white" />
//                 </div>
//                 <div>
//                   <h1 className="text-4xl font-bold text-gray-900">JetOpinion</h1>
//                   <p className="text-sm text-blue-600 font-medium">Airline Service Analytics Platform</p>
//                 </div>
//               </div>
//               <p className="text-lg text-gray-600">
//                 ML-powered insights from {overallStats.totalReviews.toLocaleString()} airline reviews
//               </p>
//             </div>
//             <div className="flex gap-4">
//               <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
//                 <SelectTrigger className="w-40">
//                   <SelectValue />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="3months">Last 3 months</SelectItem>
//                   <SelectItem value="6months">Last 6 months</SelectItem>
//                   <SelectItem value="12months">Last 12 months</SelectItem>
//                   <SelectItem value="all">All time</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>
//         </div>

//         {/* Overview Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <Card>
//             <CardContent className="p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-600">Total Reviews</p>
//                   <p className="text-3xl font-bold">{overallStats.totalReviews.toLocaleString()}</p>
//                 </div>
//                 <Users className="w-8 h-8 text-blue-500" />
//               </div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardContent className="p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-600">Average Rating</p>
//                   <div className="flex items-center gap-2">
//                     <p className="text-3xl font-bold">{overallStats.avgRating}</p>
//                     <div className="flex">
//                       {[...Array(5)].map((_, i) => (
//                         <Star
//                           key={i}
//                           className={`w-4 h-4 ${
//                             i < Math.floor(overallStats.avgRating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
//                           }`}
//                         />
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//                 <Star className="w-8 h-8 text-yellow-500" />
//               </div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardContent className="p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-600">Positive Reviews</p>
//                   <p className="text-3xl font-bold text-green-600">{overallStats.positiveReviews}%</p>
//                 </div>
//                 <ThumbsUp className="w-8 h-8 text-green-500" />
//               </div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardContent className="p-6">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-sm font-medium text-gray-600">Negative Reviews</p>
//                   <p className="text-3xl font-bold text-red-600">{overallStats.negativeReviews}%</p>
//                 </div>
//                 <ThumbsDown className="w-8 h-8 text-red-500" />
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         <Tabs defaultValue="rankings" className="space-y-6">
//           <TabsList className="grid w-full grid-cols-4">
//             <TabsTrigger value="rankings">Airline Rankings</TabsTrigger>
//             <TabsTrigger value="categories">Service Categories</TabsTrigger>
//             <TabsTrigger value="visualizations">Data Visualizations</TabsTrigger>
//             <TabsTrigger value="trends">Trends</TabsTrigger>
//           </TabsList>

//           <TabsContent value="rankings" className="space-y-6">
//             <div className="grid lg:grid-cols-2 gap-6">
//               {/* Top Performers */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-2">
//                     <Award className="w-5 h-5 text-yellow-500" />
//                     Top Performing Airlines
//                   </CardTitle>
//                   <CardDescription>Highest rated airlines based on customer reviews</CardDescription>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   {topAirlines.map((airline, index) => (
//                     <div key={airline.name} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
//                       <div className="flex items-center gap-3">
//                         <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-sm font-bold text-green-700">
//                           {index + 1}
//                         </div>
//                         <div>
//                           <p className="font-medium">{airline.name}</p>
//                           <p className="text-sm text-gray-600">{airline.reviews.toLocaleString()} reviews</p>
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <span className="font-bold text-lg">{airline.rating}</span>
//                         {getTrendIcon(airline.trend)}
//                       </div>
//                     </div>
//                   ))}
//                 </CardContent>
//               </Card>

//               {/* Worst Performers */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-2">
//                     <Activity className="w-5 h-5 text-red-500" />
//                     Lowest Rated Airlines
//                   </CardTitle>
//                   <CardDescription>Airlines with the most negative feedback</CardDescription>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   {worstAirlines.map((airline, index) => (
//                     <div key={airline.name} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
//                       <div className="flex items-center gap-3">
//                         <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-sm font-bold text-red-700">
//                           {index + 1}
//                         </div>
//                         <div>
//                           <p className="font-medium">{airline.name}</p>
//                           <p className="text-sm text-gray-600">{airline.reviews.toLocaleString()} reviews</p>
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-2">
//                         <span className="font-bold text-lg">{airline.rating}</span>
//                         {getTrendIcon(airline.trend)}
//                       </div>
//                     </div>
//                   ))}
//                 </CardContent>
//               </Card>
//             </div>
//           </TabsContent>

//           <TabsContent value="categories" className="space-y-6">
//             <Card>
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <BarChart3 className="w-5 h-5" />
//                   Service Category Performance
//                 </CardTitle>
//                 <CardDescription>Average scores across different service aspects</CardDescription>
//               </CardHeader>
//               <CardContent className="space-y-6">
//                 {serviceCategories.map((category) => (
//                   <div key={category.category} className="space-y-2">
//                     <div className="flex items-center justify-between">
//                       <span className="font-medium">{category.category}</span>
//                       <div className="flex items-center gap-2">
//                         <span className="text-sm font-bold">{category.score}%</span>
//                         <Badge variant={category.trend > 0 ? "default" : "destructive"} className="text-xs">
//                           {category.trend > 0 ? "+" : ""}
//                           {category.trend}%
//                         </Badge>
//                       </div>
//                     </div>
//                     <Progress value={category.score} className="h-3" />
//                   </div>
//                 ))}
//               </CardContent>
//             </Card>
//           </TabsContent>

//           <TabsContent value="visualizations" className="space-y-6">
//             <div className="grid lg:grid-cols-2 gap-6">
//               {/* Airline Ratings Bar Chart */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Airline Ratings Comparison</CardTitle>
//                   <CardDescription>Average ratings across major airlines</CardDescription>
//                 </CardHeader>
//                 <CardContent>
//                   <ChartContainer
//                     config={{
//                       rating: {
//                         label: "Rating",
//                         color: "hsl(var(--chart-1))",
//                       },
//                     }}
//                     className="h-[300px]"
//                   >
//                     <ResponsiveContainer width="100%" height="100%">
//                       <BarChart data={airlineRatingsChart}>
//                         <CartesianGrid strokeDasharray="3 3" />
//                         <XAxis dataKey="airline" angle={-45} textAnchor="end" height={80} />
//                         <YAxis domain={[0, 5]} />
//                         <ChartTooltip content={<ChartTooltipContent />} />
//                         <Bar dataKey="rating" fill="var(--color-rating)" radius={[4, 4, 0, 0]} />
//                       </BarChart>
//                     </ResponsiveContainer>
//                   </ChartContainer>
//                 </CardContent>
//               </Card>

//               {/* Sentiment Distribution Pie Chart */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Sentiment Distribution</CardTitle>
//                   <CardDescription>Overall review sentiment breakdown</CardDescription>
//                 </CardHeader>
//                 <CardContent>
//                   <ChartContainer
//                     config={{
//                       positive: {
//                         label: "Positive",
//                         color: "#10b981",
//                       },
//                       negative: {
//                         label: "Negative",
//                         color: "#ef4444",
//                       },
//                       neutral: {
//                         label: "Neutral",
//                         color: "#f59e0b",
//                       },
//                     }}
//                     className="h-[300px]"
//                   >
//                     <ResponsiveContainer width="100%" height="100%">
//                       <PieChart>
//                         <Pie
//                           data={sentimentDistribution}
//                           cx="50%"
//                           cy="50%"
//                           outerRadius={80}
//                           dataKey="value"
//                           label={({ name, value }) => `${name}: ${value}%`}
//                         >
//                           {sentimentDistribution.map((entry, index) => (
//                             <Cell key={`cell-${index}`} fill={entry.color} />
//                           ))}
//                         </Pie>
//                         <ChartTooltip content={<ChartTooltipContent />} />
//                       </PieChart>
//                     </ResponsiveContainer>
//                   </ChartContainer>
//                 </CardContent>
//               </Card>

//               {/* Service Categories Bar Chart */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Service Category Scores</CardTitle>
//                   <CardDescription>Performance across service categories</CardDescription>
//                 </CardHeader>
//                 <CardContent>
//                   <ChartContainer
//                     config={{
//                       score: {
//                         label: "Score",
//                         color: "hsl(var(--chart-2))",
//                       },
//                     }}
//                     className="h-[300px]"
//                   >
//                     <ResponsiveContainer width="100%" height="100%">
//                       <BarChart data={serviceCategoryChart} layout="horizontal">
//                         <CartesianGrid strokeDasharray="3 3" />
//                         <XAxis type="number" domain={[0, 100]} />
//                         <YAxis dataKey="category" type="category" width={100} />
//                         <ChartTooltip content={<ChartTooltipContent />} />
//                         <Bar dataKey="score" fill="var(--color-score)" radius={[0, 4, 4, 0]} />
//                       </BarChart>
//                     </ResponsiveContainer>
//                   </ChartContainer>
//                 </CardContent>
//               </Card>

//               {/* Monthly Trends Line Chart */}
//               <Card>
//                 <CardHeader>
//                   <CardTitle>Monthly Satisfaction Trends</CardTitle>
//                   <CardDescription>Customer satisfaction over time</CardDescription>
//                 </CardHeader>
//                 <CardContent>
//                   <ChartContainer
//                     config={{
//                       satisfaction: {
//                         label: "Satisfaction",
//                         color: "hsl(var(--chart-3))",
//                       },
//                     }}
//                     className="h-[300px]"
//                   >
//                     <ResponsiveContainer width="100%" height="100%">
//                       <LineChart data={monthlyTrends}>
//                         <CartesianGrid strokeDasharray="3 3" />
//                         <XAxis dataKey="month" />
//                         <YAxis domain={[60, 80]} />
//                         <ChartTooltip content={<ChartTooltipContent />} />
//                         <Line
//                           type="monotone"
//                           dataKey="satisfaction"
//                           stroke="var(--color-satisfaction)"
//                           strokeWidth={3}
//                           dot={{ fill: "var(--color-satisfaction)", strokeWidth: 2, r: 4 }}
//                         />
//                       </LineChart>
//                     </ResponsiveContainer>
//                   </ChartContainer>
//                 </CardContent>
//               </Card>
//             </div>
//           </TabsContent>

//           <TabsContent value="trends" className="space-y-6">
//             <Card>
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <TrendingUp className="w-5 h-5" />
//                   Monthly Satisfaction Trends
//                 </CardTitle>
//                 <CardDescription>Customer satisfaction trends over the past 12 months</CardDescription>
//               </CardHeader>
//               <CardContent>
//                 <div className="space-y-4">
//                   {monthlyTrends.map((month) => (
//                     <div key={month.month} className="flex items-center justify-between p-3 border rounded-lg">
//                       <div className="flex items-center gap-4">
//                         <span className="font-medium w-12">{month.month}</span>
//                         <div className="flex-1">
//                           <Progress value={month.satisfaction} className="h-3 w-32" />
//                         </div>
//                       </div>
//                       <div className="text-right">
//                         <p className="font-bold">{month.satisfaction}%</p>
//                         <p className="text-xs text-gray-500">{month.reviews.toLocaleString()} reviews</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </CardContent>
//             </Card>
//           </TabsContent>
//         </Tabs>

//         {/* Key Insights */}
//         <Card className="mt-8">
//           <CardHeader>
//             <CardTitle>Key ML Insights</CardTitle>
//             <CardDescription>Automated insights generated from your airline review dataset</CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
//               <div className="p-4 bg-blue-50 rounded-lg">
//                 <h4 className="font-semibold text-blue-900 mb-2">Entertainment Systems</h4>
//                 <p className="text-sm text-blue-700">
//                   Airlines with modern entertainment systems receive 23% higher ratings on average
//                 </p>
//               </div>
//               <div className="p-4 bg-green-50 rounded-lg">
//                 <h4 className="font-semibold text-green-900 mb-2">Premium Economy</h4>
//                 <p className="text-sm text-green-700">
//                   Premium economy passengers are 40% more likely to leave positive reviews
//                 </p>
//               </div>
//               <div className="p-4 bg-yellow-50 rounded-lg">
//                 <h4 className="font-semibold text-yellow-900 mb-2">Flight Delays</h4>
//                 <p className="text-sm text-yellow-700">
//                   Delays over 2 hours correlate with 65% increase in negative sentiment
//                 </p>
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }
