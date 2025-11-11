export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")

  if (!query) {
    return Response.json({ error: "Search query is required" }, { status: 400 })
  }

  const apiKey = process.env.YOUTUBE_API_KEY

  if (!apiKey) {
    return Response.json({ error: "YouTube API key not configured" }, { status: 500 })
  }

  try {
    // Search for videos
    const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=20&key=${apiKey}`
    const searchResponse = await fetch(searchUrl)

    if (!searchResponse.ok) {
      const errorData = await searchResponse.json().catch(() => ({}))
      return Response.json(
        { error: `YouTube API error: ${errorData.error?.message || "Failed to fetch videos"}` },
        { status: searchResponse.status },
      )
    }

    const data = await searchResponse.json()

    if (!data.items || data.items.length === 0) {
      return Response.json({ items: [] })
    }

    // Fetch video details to get duration and view count
    const videoIds = data.items.map((item: any) => item.id.videoId).join(",")
    const detailsUrl = `https://www.googleapis.com/youtube/v3/videos?part=contentDetails,statistics&id=${videoIds}&key=${apiKey}`

    const detailsResponse = await fetch(detailsUrl)

    let enrichedVideos = data.items

    if (detailsResponse.ok) {
      const detailsData = await detailsResponse.json()
      const detailsMap = new Map(detailsData.items?.map((item: any) => [item.id, item]) || [])

      enrichedVideos = data.items.map((item: any) => {
        const details = detailsMap.get(item.id.videoId)
        return {
          ...item,
          duration: details?.contentDetails?.duration,
          viewCount: details?.statistics?.viewCount,
        }
      })
    }

    return Response.json({ items: enrichedVideos })
  } catch (error) {
    console.error("[v0] API route error:", error)
    return Response.json({ error: "Failed to fetch videos" }, { status: 500 })
  }
}
