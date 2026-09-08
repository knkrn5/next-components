"use client";
import { useState, useRef, useEffect } from "react";
import "./thesisbook.css";

interface ThesisData {
  degreeName: string;
  universityName: string;
  thesisTitle: string;
  submissionDetails: string;
  authorPhrase: string;
  authorName: string;
  year: string;
}

const DEFAULT_DATA: ThesisData = {
  degreeName: "DOCTOR OF PHILOSOPHY",
  universityName: "UNIVERSITY OF SCIENCES & ARTS",
  thesisTitle: "THE NATURE OF INTELLIGENCE",
  submissionDetails:
    "A THESIS SUBMITTED IN PARTIAL FULFILMENT\nOF THE REQUIREMENTS FOR THE DEGREE",
  authorPhrase: "PRESENTED BY",
  authorName: "KARAN",
  year: "MMXXV",
};

/* ─── Seal SVG (circular crest) ─── */
function SealSVG() {
  return (
    <svg
      viewBox="0 0 100 100"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer ring */}
      <circle
        cx="50"
        cy="50"
        r="47"
        fill="none"
        stroke="#c8a84b"
        strokeWidth="1.2"
        opacity="0.9"
      />
      {/* Inner ring */}
      <circle
        cx="50"
        cy="50"
        r="40"
        fill="none"
        stroke="#c8a84b"
        strokeWidth="0.6"
        opacity="0.5"
      />
      {/* Fill */}
      <circle cx="50" cy="50" r="46" fill="url(#sealGrad)" />

      <defs>
        <radialGradient id="sealGrad" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#1e2a6a" />
          <stop offset="100%" stopColor="#0b1030" />
        </radialGradient>
      </defs>

      {/* Arc text - top */}
      <path id="topArc" d="M 10,50 A 40,40 0 0,1 90,50" fill="none" />
      <text
        fontFamily="Cinzel, serif"
        fontSize="7.5"
        fill="#c8a84b"
        letterSpacing="2.5"
      >
        <textPath href="#topArc" startOffset="8%">
          VERITAS · SCIENTIA · HONOR
        </textPath>
      </text>

      {/* Arc text - bottom */}
      <path id="bottomArc" d="M 12,55 A 40,40 0 0,0 88,55" fill="none" />
      <text
        fontFamily="Cinzel, serif"
        fontSize="6.5"
        fill="#c8a84b"
        letterSpacing="2"
        opacity="0.8"
      >
        <textPath href="#bottomArc" startOffset="12%">
          EST · MDCCCLXII
        </textPath>
      </text>

      {/* Central shield shape */}
      <path
        d="M50 22 L62 28 L62 44 Q62 54 50 60 Q38 54 38 44 L38 28 Z"
        fill="#1a2354"
        stroke="#c8a84b"
        strokeWidth="0.8"
        opacity="0.9"
      />
      {/* Book icon inside shield */}
      <rect
        x="43"
        y="34"
        width="14"
        height="10"
        rx="0.5"
        fill="none"
        stroke="#c8a84b"
        strokeWidth="0.8"
      />
      <line
        x1="50"
        y1="34"
        x2="50"
        y2="44"
        stroke="#c8a84b"
        strokeWidth="0.6"
      />
      <line
        x1="44"
        y1="37"
        x2="49"
        y2="37"
        stroke="#c8a84b"
        strokeWidth="0.5"
      />
      <line
        x1="44"
        y1="39.5"
        x2="49"
        y2="39.5"
        stroke="#c8a84b"
        strokeWidth="0.5"
      />
      <line
        x1="51"
        y1="37"
        x2="56"
        y2="37"
        stroke="#c8a84b"
        strokeWidth="0.5"
      />
      <line
        x1="51"
        y1="39.5"
        x2="56"
        y2="39.5"
        stroke="#c8a84b"
        strokeWidth="0.5"
      />

      {/* Stars */}
      {[20, 160, 200, 340].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = 50 + 33 * Math.cos(rad);
        const y = 50 + 33 * Math.sin(rad);
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="5"
            fill="#c8a84b"
            opacity="0.7"
          >
            ✦
          </text>
        );
      })}
    </svg>
  );
}

/* ─── Decorative Rule ─── */
function GoldRule() {
  return (
    <div className="cover-rule">
      <div className="rule-line" />
      <div className="rule-diamond" />
      <div className="rule-line" />
    </div>
  );
}

/* ─── Main Component ─── */
export default function ThesisBook() {
  const [data, setData] = useState<ThesisData>(DEFAULT_DATA);

  const update =
    (key: keyof ThesisData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setData((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <div className="thesis-scene">
      <div className="book-wrapper">
        {/* ── The Book ── */}
        <div className="book">
          {/* Spine */}
          <div className="book-spine">
            <div className="spine-text">
              <span>{data.authorName.split(" ").pop()?.toUpperCase()}</span>
              <span className="spine-divider" />
              <span>
                {data.thesisTitle
                  .split(" ")
                  .slice(0, 3)
                  .join(" ")
                  .toUpperCase()}
              </span>
              <span className="spine-divider" />
              <span>{data.year}</span>
            </div>
          </div>

          {/* Front Cover */}
          <div className="book-cover">
            {/* ── Header ── */}
            <div className="cover-header">
              <div className="degree-name gold">
                {data.degreeName || "DEGREE NAME"}
              </div>
              <div className="university-name gold">
                {data.universityName || "UNIVERSITY NAME"}
              </div>
            </div>

            {/* ── Seal ── */}
            <div className="cover-seal">
              <SealSVG />
            </div>

            <GoldRule />

            {/* ── Title Block ── */}
            <div className="cover-title-block">
              <div className="thesis-title gold">
                {data.thesisTitle || "THESIS TITLE"}
              </div>
              <div className="submission-details gold">
                {data.submissionDetails.split("\n").map((line, i) => (
                  <span key={i}>
                    {line}
                    <br />
                  </span>
                ))}
                {data.degreeName || "DEGREE NAME"}
              </div>
            </div>

            <GoldRule />

            {/* ── Author Block ── */}
            <div className="cover-author-block">
              <div className="by-label gold">BY</div>
              <div className="author-phrase gold">
                {data.authorPhrase || "PRESENTED BY"}
              </div>
              <div className="author-name gold">
                {data.authorName || "AUTHOR NAME"}
              </div>
              <div className="cover-year gold">{data.year || "YEAR"}</div>
            </div>
          </div>

          {/* Bottom Edge */}
          <div className="book-bottom" />
        </div>

        {/* ── Editor Panel ── */}
        <div className="editor-panel">
          <h3>✦ &nbsp; CUSTOMISE YOUR THESIS &nbsp; ✦</h3>

          {[
            {
              label: "DEGREE NAME",
              key: "degreeName" as const,
              multiline: false,
            },
            {
              label: "UNIVERSITY NAME",
              key: "universityName" as const,
              multiline: false,
            },
            {
              label: "THESIS TITLE",
              key: "thesisTitle" as const,
              multiline: false,
            },
            {
              label: "SUBMISSION DETAILS",
              key: "submissionDetails" as const,
              multiline: true,
            },
            {
              label: "AUTHOR PHRASE",
              key: "authorPhrase" as const,
              multiline: false,
            },
            {
              label: "AUTHOR NAME",
              key: "authorName" as const,
              multiline: false,
            },
            { label: "YEAR", key: "year" as const, multiline: false },
          ].map(({ label, key, multiline }) => (
            <div className="field-group" key={key}>
              <label>{label}</label>
              {multiline ? (
                <textarea value={data[key]} onChange={update(key)} rows={2} />
              ) : (
                <input type="text" value={data[key]} onChange={update(key)} />
              )}
            </div>
          ))}

          <p className="editor-hint">Hover the book to see it shift ✦</p>
        </div>
      </div>
    </div>
  );
}
