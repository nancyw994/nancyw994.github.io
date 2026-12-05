# Mountains & Beyond — asset and data checklist

All 30 destinations have illustrations. The following are provisional artistic interpretations based on general geographic descriptions and should be reviewed against verified site photographs:

- Laojun Mountain
- Tianmen Mountain
- Gele Mountain
- Mao’er Mountain
- Mount Hollywood
- Liuding Mountain
- Red Leaf Valley
- Jingyuetan National Forest Park

No personal photos, visit dates, trails, GPX files, hiking distances, elevation gains, durations, or summit claims have been supplied.

## Outstanding geographic checks

- The visitor confirmed Laojun Mountain in Chongqing Yubei, Wuzhi Mountain in Hainan, and Red Leaf Valley in Benxi. Verify the exact coordinates for Laojun Mountain and Red Leaf Valley; Laojun Mountain elevation remains unset.
- Liuding Mountain: 514 m is a map-point estimate, not a verified summit elevation; the summit value remains unset.
- The supplied Jade Dragon Snow Mountain elevation conflicts with a reported newer measurement; verify against primary survey records.
- Mount Tai and Gele Mountain have conflicting official elevations; Mogan Mountain, Mount Olympus and Mount Hollywood also have differing reference values. Mont Blanc’s snow-covered height varies. See the corresponding records and sources.
- Representative coordinates and remaining mountain elevations require source review before publication.

## Adding assets and records

Add a transparent illustration path in `illustrationPath`; use separate, reference-informed artwork for each destination. Add personal photos to `assets/outdoors/photos/` and paths in `galleryImages` as objects such as `{"src":"assets/outdoors/photos/example.jpg","alt":"Description"}`. Add optional personal `visitDate`, `trailName`, `distanceKm`, `elevationGainMeters`, `durationMinutes`, `highestElevationReachedMeters`, and `personalNotes` in `data/outdoor-destinations.json`. Set `explorationStatus` to `Hiked`, `Summited`, or `Visited` only when confirmed; `trailCompleted` should be `true` only when completion is confirmed. Add a recorded route under `assets/outdoors/routes/` and reference it in `gpxPath`.
