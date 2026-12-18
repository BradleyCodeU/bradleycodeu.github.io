---
layout: default
title: AP Computer Science Principles Curriculum Overview
permalink: /apcsp/
tags:
  - apcsp
---

{% for unit in site.data.apcsp_units[page.collection] %}
{% if unit.title contains 'menu' %}{{ unit.content | markdownify }}{% endif %}
{% endfor %}

{% for unit in site.data.apcsp_units[page.collection] %}
{% if unit.heading %}
{{ unit.heading | markdownify }}
{% endif %}
{% if unit.file %}
{% assign unit_doc = site.apcsp | where: "relative_path", unit.file | first %}
{{ unit_doc.content | markdownify }}
{% else %}
{% unless unit.title contains 'menu' %}
{{ unit.content | markdownify }}
{% endunless %}
{% endif %}
{% endfor %}
