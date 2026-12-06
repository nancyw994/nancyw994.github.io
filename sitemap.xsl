<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform" xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" exclude-result-prefixes="s image">
  <xsl:output method="html" encoding="UTF-8" doctype-system="about:legacy-compat"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>Site Map · Nancy Wu</title>
        <style>
          * { box-sizing: border-box; }
          body { margin: 0; background: #f8f6f0; color: #34443a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
          main { width: min(760px, calc(100% - 40px)); margin: 0 auto; padding: 72px 0; }
          .eyebrow { color: #788b7d; font-size: 12px; letter-spacing: .15em; text-transform: uppercase; }
          h1 { margin: 18px 0 12px; font: 500 clamp(38px, 6vw, 58px)/1.1 Georgia, serif; letter-spacing: -.03em; }
          .intro { color: #6a796f; line-height: 1.7; max-width: 58ch; margin-bottom: 44px; }
          .count { color: #738578; font-size: 13px; margin-bottom: 14px; }
          .page { border-top: 1px solid #d9dfd5; padding: 20px 0; overflow-wrap: anywhere; }
          .page:last-child { border-bottom: 1px solid #d9dfd5; }
          a { color: #365f4a; text-decoration-thickness: 1px; text-underline-offset: 4px; }
          .url { font-size: 16px; line-height: 1.6; }
          .image { color: #77887c; font-size: 13px; margin: 9px 0 0; }
          .foot { margin-top: 42px; font-size: 13px; }
          @media (max-width: 600px) { main { padding: 48px 0; } .url { font-size: 14px; } }
        </style>
      </head>
      <body>
        <main>
          <div class="eyebrow">Nancy Wu · Personal Website</div>
          <h1>Site Map</h1>
          <p class="intro">A list of pages on this website, provided to help search engines discover its content.</p>
          <div class="count"><xsl:value-of select="count(s:urlset/s:url)"/> pages</div>
          <xsl:for-each select="s:urlset/s:url">
            <div class="page">
              <a class="url"><xsl:attribute name="href"><xsl:value-of select="s:loc"/></xsl:attribute><xsl:value-of select="s:loc"/></a>
              <xsl:for-each select="image:image">
                <p class="image">Image: <a><xsl:attribute name="href"><xsl:value-of select="image:loc"/></xsl:attribute><xsl:value-of select="image:loc"/></a></p>
              </xsl:for-each>
            </div>
          </xsl:for-each>
          <p class="foot"><a href="/">← Back to the website</a></p>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
