---
layout: default
title: AP Computer Science A Curriculum Overview
permalink: /apcsa/
tags:
  - apcsa
---

{% for unit in site.data.apcsa_units[page.collection] %}
{% if unit.title contains 'menu' %}{{ unit.content | markdownify }}{% endif %}
{% endfor %}

{% for unit in site.data.apcsa_units[page.collection] %}
{% if unit.heading %}
{{ unit.heading | markdownify }}
{% endif %}
{% if unit.file %}
{% assign unit_doc = site.apcsa | where: "relative_path", unit.file | first %}
{{ unit_doc.content | markdownify }}
{% else %}
{% unless unit.title contains 'menu' %}
{{ unit.content | markdownify }}
{% endunless %}
{% endif %}
{% endfor %}
