---
layout: post
title: "River basin maps are mesmerizing"
date: 2026-12-02
description: self-similar networks, from Romanesco broccoli to metabolic scaling, and four of the largest river basins drawn from 90 m stream maps
tags: maps rivers fractals
categories: science-art
related_posts: false
---

<link rel="stylesheet" href="{{ '/assets/css/zoom-pan.css' | relative_url }}">
<style>
  .tri-box { position: relative; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 6px; background: #000; }
  .tri-box img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .tri-box span { position: absolute; left: 0.4rem; top: 0.4rem; padding: 0 0.45rem; border-radius: 4px; background: rgba(0, 0, 0, 0.6); color: #fff; font-weight: 700; font-size: 1.1rem; line-height: 1.6; }
</style>

<figure>
  <div class="zp" data-zoom-src="{{ '/assets/img/river-basins/river-basins-amazon-zoom.webp' | relative_url }}">
    <img src="{{ '/assets/img/river-basins/river-basins-amazon.webp' | relative_url }}" alt="The Amazon river basin drawn from its stream network; rivers outside the basin are dimmed">
  </div>
  <figcaption class="caption">The Amazon basin. Scroll or pinch to zoom, drag to move.</figcaption>
</figure>

Fractality is surprisingly ubiquitous in nature. An often-cited example is the Romanesco broccoli (a). Of course, at some point in the zooming process, the pattern stops. But the self-similarity characteristic of fractals can also be found, to some extent, in many more examples: coastlines (check out [this video from 3Blue1Brown](https://www.youtube.com/watch?v=gB9n2gHsHN4) on this topic), tree branching, or Lichtenberg figures (c), a "_branching electric discharge that sometimes appears on the surface or in the interior of insulating materials_" ([Wikipedia](https://en.wikipedia.org/wiki/Lichtenberg_figure)).

<div class="row mt-3 triptych">
  <div class="col-12 col-sm-4 mt-3 mt-sm-0">
    <div class="tri-box"><img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/Romanesco_Brassica_oleracea_Richard_Bartz.jpg" loading="lazy" style="object-position: 50% 50%" alt="Romanesco broccoli, whose cones are made of smaller cones"><span>a</span></div>
  </div>
  <div class="col-12 col-sm-4 mt-3 mt-sm-0">
    <div class="tri-box"><img src="{{ '/assets/img/river-basins/zhang2022-liver-vessels.webp' | relative_url }}" loading="lazy" alt="3D reconstruction of the portal vein (cyan) and hepatic vein (yellow) in a mouse liver lobe"><span>b</span></div>
  </div>
  <div class="col-12 col-sm-4 mt-3 mt-sm-0">
    <div class="tri-box"><img src="https://upload.wikimedia.org/wikipedia/commons/6/68/Lichtenberg_Fractal_Figure_03.jpg" loading="lazy" style="object-position: 50% 50%" alt="Lichtenberg figure: branching discharge pattern in a block of plexiglas"><span>c</span></div>
  </div>
</div>
<div class="caption">
  (a) Romanesco broccoli, by Richard Bartz (<a href="https://commons.wikimedia.org/wiki/File:Romanesco_Brassica_oleracea_Richard_Bartz.jpg">Wikimedia Commons</a>, CC BY-SA 2.5). (b) 3D reconstruction of the portal vein (cyan) and hepatic vein (yellow) in an intact mouse liver lobe; scale bar, 1 mm. From Fig. 2d of Zhang et al. (2022), "Multiscale reconstruction of various vessels in the intact murine liver lobe", <em>Communications Biology</em> 5, <a href="https://doi.org/10.1038/s42003-022-03221-2">doi:10.1038/s42003-022-03221-2</a>, CC BY 4.0. (c) A Lichtenberg figure created by the dielectric breakdown of plexiglas under electron irradiation, by Timothée Rolland (<a href="https://commons.wikimedia.org/wiki/File:Lichtenberg_Fractal_Figure_03.jpg">Wikimedia Commons</a>, CC BY-SA 4.0). All three cropped to the same 4:3 frame.
</div>

Fractality is also at the heart of one of the most celebrated theories in biology. In 1997, Geoffrey B. West, James H. Brown and Brian J. Enquist published a paper entitled "[A general model for the origin of allometric scaling laws in biology](https://doi.org/10.1126/science.276.5309.122)", which derives biological scaling laws from self-similar networks that distribute resources: the cardiovascular system in animals, the vascular system in plants, and the tracheal system in insects. It has since taken an important place in ecology, through the so-called metabolic theory of ecology. There is a great video about this on the [Veritasium channel](https://www.youtube.com/watch?v=tL9Lw250spc).

As I was reading through these papers, I came across a [nice video](https://youtu.be/HugGwjogPv0) by Milos Popovic, in which he shows how to draw river basin maps in R, using the Amazon as an example. These maps are surprisingly close to how I imagine a cardiovascular network to be (see for example figure b above, from [this article](https://doi.org/10.1038/s42003-022-03221-2)). I tried it myself on other basins, and then switched to another database: the [Hydrography90m](https://hydrography.org/hydrography90m/hydrography90m_layers/) stream network, instead of the one Milos uses ([HydroSHEDS](https://www.hydrosheds.org/)). Here are four of the largest river basins: the Amazon (at the top of this post), the Yangtze, the Congo and the Danube. I hope you can appreciate the self-similar structure of these networks. Quite mesmerizing.

{% assign basins = "yangtze|Yangtze;congo|Congo;danube|Danube" | split: ";" %}
{% for b in basins %}
{% assign f = b | split: "|" %}

<figure class="mt-4">
  <div class="zp" data-zoom-src="{{ '/assets/img/river-basins/river-basins-' | append: f[0] | append: '-zoom.webp' | relative_url }}">
    <img src="{{ '/assets/img/river-basins/river-basins-' | append: f[0] | append: '.webp' | relative_url }}" alt="The {{ f[1] }} river basin drawn from its stream network; rivers outside the basin are dimmed">
  </div>
  <figcaption class="caption">{{ f[1] }}. Scroll or pinch to zoom, drag to move.</figcaption>
</figure>
{% endfor %}

<p class="caption mt-4">Stream network: Hydrography90m (Amatulli et al. 2022, <a href="https://doi.org/10.5194/essd-14-4525-2022">doi:10.5194/essd-14-4525-2022</a>, CC BY-NC 4.0). Basin outlines: HydroBASINS (Lehner and Grill 2013). Line width and brightness grow with Strahler order; rivers outside the basin are dimmed.</p>

<script src="{{ '/assets/js/zoom-pan.js' | relative_url }}"></script>
