export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const channelId = searchParams.get("channelId")

  if (!channelId) {
    return Response.json({ error: "Channel ID is required" }, { status: 400 })
  }

  const apiKey = process.env.YOUTUBE_API_KEY

  if (!apiKey) {
    return Response.json({ error: "YouTube API key not configured" }, { status: 500 })
  }

  try {
    const channelUrl = `https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${encodeURIComponent(channelId)}&key=${apiKey}`
    const channelResponse = await fetch(channelUrl)

    if (!channelResponse.ok) {
      throw new Error("Failed to fetch channel details")
    }

    const channelData = await channelResponse.json()
    const channelInfo = channelData.items?.[0]

    const searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${encodeURIComponent(channelId)}&type=video&maxResults=10&order=relevance&key=${apiKey}`
    const searchResponse = await fetch(searchUrl)

    let relatedVideos = []
    if (searchResponse.ok) {
      const searchData = await searchResponse.json()

      if (searchData.items && searchData.items.length > 0) {
        const videoIds = searchData.items.map((item: any) => item.id.videoId).join(",")
        const detailsUrl = `https://www.googleapis.com/youtube/v3/videos?part=contentDetails,statistics&id=${videoIds}&key=${apiKey}`

        const detailsResponse = await fetch(detailsUrl)
        if (detailsResponse.ok) {
          const detailsData = await detailsResponse.json()
          const detailsMap = new Map(detailsData.items?.map((item: any) => [item.id, item]) || [])

          relatedVideos = searchData.items.map((item: any) => {
            const details = detailsMap.get(item.id.videoId)
            return {
              ...item,
              duration: details?.contentDetails?.duration,
              viewCount: details?.statistics?.viewCount,
            }
          })
        }
      }
    }

    return Response.json({
      channel: {
        title: channelInfo?.snippet?.title,
        description: channelInfo?.snippet?.description,
        profileImage: channelInfo?.snippet?.thumbnails?.high?.url,
      },
      related: relatedVideos,
    })
  } catch (error) {
    console.error("[v0] Channel route error:", error)
    return Response.json(
      {
        channel: { title: "Channel", description: "No description available" },
        related: [],
      },
      { status: 200 },
    )
  }
}
