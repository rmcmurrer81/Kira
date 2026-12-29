/* Dated public project retrieval. Browser-only; no model calls or chat storage.
 * This layer never searches private repositories at runtime. Its only input is
 * the reviewed, hash-checked public summary distributed with the website.
 */
(function(root){
  'use strict';
  const IDS=["companion-robotics","newbrain","ideaforge","humanoid-researcher","world","bluebook","avatar-body","aster","patient-horizon","physiology-bridge","healthspan","temporary-creator","evelyn","arcade","coding-academy"];
  const SOURCE={"coding-academy":"coding-academy.html","companion-robotics":"companion-robotics.html","newbrain":"newbrain.html#newbrain-original-core-2026-10-28","ideaforge":"knowledge.html#ideaforge","humanoid-researcher":"knowledge.html#humanoid-researcher","world":"kira-world.html#temporary-ai-creator","bluebook":"knowledge.html#bluebook","avatar-body":"kira-world-avatar-builder.html#avatar-builder-head-depth-2026-10-28","aster":"projects.html","patient-horizon":"patient-horizon.html","physiology-bridge":"patient-horizon.html#physiology-bridge","healthspan":"research.html#healthspan-lab","temporary-creator":"kira-world-person-creator.html#person-creator-renamed-2026-10-24","evelyn":"evelyn-avatar.html#evelyn-head-eyes-conversation-2026-10-25","arcade":"arcade/index.html#ar-games-title"};
  // Dated October 29 additions use new source sections; archived reviews keep their own links.
  const CURRENT_SOURCE={"newbrain":"newbrain.html#newbrain-mathematics-and-learning-2026-10-29","avatar-body":"kira-world-avatar-builder.html#avatar-builder-a44-a45-2026-10-29"};
  const OCT29_LATER_SOURCE={"newbrain":"newbrain.html#newbrain-diagnostic-custody-2026-10-29","avatar-body":"kira-world-avatar-builder.html#avatar-builder-camera-transport-source-2026-10-29"};
  const OCT29_EVENING_SOURCE={"newbrain":"newbrain.html#newbrain-typed-input-host-2026-10-29","avatar-body":"kira-world-avatar-builder.html#avatar-builder-reference-bounds-2026-10-29"};
  const OCT30_SOURCE={"newbrain":"newbrain.html#newbrain-conversation-interface-2026-10-30"};
  const OCT30_QUALIFIED_SOURCE={"newbrain":"newbrain.html#newbrain-open-language-source72-2026-10-30"};
  const OCT30_LESSON_SOURCE={"newbrain":"newbrain.html#newbrain-word-lesson-a75-2026-10-30"};
  const OCT30_A87_SOURCE={"newbrain":"newbrain.html#newbrain-word-study-a87-a92-2026-10-30"};
  const OCT30_A94_SOURCE={"newbrain":"newbrain.html#newbrain-continuation-a94-2026-10-30"};
  const OCT30_A98_SOURCE={"newbrain":"newbrain.html#newbrain-continuing-lesson-a98-2026-10-30"};
  const OCT31_SOURCE={"newbrain":"newbrain.html#newbrain-single-reply-a108-2026-10-31","avatar-body":"kira-world-avatar-builder.html#avatar-builder-connected-head-torso-source109-2026-10-31"};
  const OCT31_LATER_SOURCE={"newbrain":"newbrain.html#newbrain-a116-practice-eligibility-2026-10-31","avatar-body":"kira-world-avatar-builder.html#avatar-builder-camera-source112-2026-10-31"};
  const OCT31_MOTION_SOURCE={"newbrain":"newbrain.html#newbrain-native-api-agreement-2026-10-31","avatar-body":"kira-world-avatar-builder.html#avatar-builder-motion-library-2026-10-31"};
  const OCT31_MEMORY_BODY_SOURCE={"newbrain":"newbrain.html#newbrain-memory-retrieval-baseline-2026-10-31","avatar-body":"kira-world-avatar-builder.html#avatar-builder-connected-neutral-body-review-2026-10-31"};
  const NOV01_SOURCE={"newbrain":"newbrain.html#newbrain-opt-in-context-selection-2026-11-01"};
  const NOV01_LATER_SOURCE={"newbrain":"newbrain.html#newbrain-native-adam-candidate-2026-11-01","avatar-body":"kira-world-avatar-builder.html#avatar-builder-profile-fields-2026-11-01"};
  const NOV02_SOURCE={"newbrain":"newbrain.html#newbrain-readout-source-2026-11-02","avatar-body":"kira-world-avatar-builder.html#avatar-builder-workspace-identity-2026-11-02"};
  const NOV02_LATER_SOURCE={"newbrain":"newbrain.html#newbrain-content-readout-qualification-2026-11-02"};
  const NOV03_SOURCE={"aster":"projects.html#aster-retention-review-2026-11-03"};
  const NOV04_SOURCE={"newbrain":"newbrain.html#newbrain-owned-record-prefix-2026-11-04","avatar-body":"kira-world-avatar-builder.html#avatar-builder-regional-scheduler-2026-11-04"};
  const NOV04_LATER_SOURCE={"newbrain":"newbrain.html#newbrain-checkpoint-memory-repair-2026-11-04","avatar-body":"kira-world-avatar-builder.html#avatar-builder-original-v5-review-2026-11-04"};
  const NOV04_FINAL_SOURCE={"newbrain":"newbrain.html#newbrain-v8v2-admission-2026-11-04","avatar-body":"kira-world-avatar-builder.html#avatar-builder-v6-v7-source-review-2026-11-04"};
  const NOV04_LATEST_SOURCE={"newbrain":"newbrain.html#newbrain-v9-closed-2026-11-04","avatar-body":"kira-world-avatar-builder.html#avatar-builder-v11-body-v7-2026-11-04"};
  const NOV04_V9_SOURCE={"newbrain":"newbrain.html#newbrain-v9-pathway-study-2026-11-04","avatar-body":"kira-world-avatar-builder.html#avatar-builder-v8-v9-body-v5-2026-11-04"};
  const NOV05_LINK_FIX_SOURCE={"world":"kira-world.html#kw-hub-title"};
  const NOV05_SOURCE={"newbrain":"newbrain.html#newbrain-v3-closed-2026-11-05","avatar-body":"kira-world-avatar-builder.html#avatar-builder-v12-body-v9-2026-11-05"};
  // Prior published packs remain valid and are preserved for regression checks.
  // Reviewed Native result for November 17 ET / November 18 UTC; older source rules stay valid.
  const NOV29_4_SOURCE={"newbrain":"newbrain.html#newbrain-native-short-typed-v2-review-2026-11-29"};
  const NOV29_3_SOURCE={"newbrain":"newbrain.html#newbrain-native-relationship-field-review-2026-11-29"};
  const NOV29_2_SOURCE={"newbrain":"newbrain.html#newbrain-native-typed-attribute-review-2026-11-29"};
  const NOV29_1_SOURCE={"newbrain":"newbrain.html#newbrain-native-compact-qa-review-2026-11-29"};
  const NOV28_6_SOURCE={"newbrain":"newbrain.html#newbrain-native-candidate-context-review-2026-11-28"};
  const NOV28_5_SOURCE={"newbrain":"newbrain.html#newbrain-native-lexical-transfer-review-2026-11-28"};
  const NOV28_4_SOURCE={"newbrain":"newbrain.html#newbrain-native-extractor-ranking-review-2026-11-28"};
  const NOV28_3_SOURCE={"newbrain":"newbrain.html#newbrain-native-request-intent-review-2026-11-28"};
  const NOV28_2_SOURCE={"newbrain":"newbrain.html#newbrain-native-matched-wording-review-2026-11-28"};
  const NOV28_1_SOURCE={"newbrain":"newbrain.html#newbrain-native-direction-balanced-review-2026-11-28"};
  const NOV27_6_SOURCE={"newbrain":"newbrain.html#newbrain-native-width-qualification-review-2026-11-27"};
  const NOV27_5_SOURCE={"newbrain":"newbrain.html#newbrain-native-compact-wording-review-2026-11-27"};
  const NOV27_4_SOURCE={"newbrain":"newbrain.html#newbrain-native-request-boundary-review-2026-11-27"};
  const NOV27_3_SOURCE={"newbrain":"newbrain.html#newbrain-native-context-branch-review-2026-11-27"};
  const NOV27_2_SOURCE={"newbrain":"newbrain.html#newbrain-native-frozen-role-transfer-review-2026-11-27"};
  const NOV27_1_SOURCE={"newbrain":"newbrain.html#newbrain-native-factored-boundary-review-2026-11-27"};
  const NOV26_7_SOURCE={"newbrain":"newbrain.html#newbrain-native-balanced-role-review-2026-11-26"};
  const NOV26_6_SOURCE={"newbrain":"newbrain.html#newbrain-native-clause-verifier-review-2026-11-26"};
  const NOV26_5_SOURCE={"newbrain":"newbrain.html#newbrain-native-registry-review-2026-11-26"};
  const NOV26_4_SOURCE={"newbrain":"newbrain.html#newbrain-native-report-comparisons-2026-11-26"};
  const NOV26_3_SOURCE={"newbrain":"newbrain.html#newbrain-native-detached-role-review-2026-11-26"};
  const NOV26_2_SOURCE={"newbrain":"newbrain.html#newbrain-native-request-availability-review-2026-11-26"};
  const NOV26_1_SOURCE={"newbrain":"newbrain.html#newbrain-native-source-role-review-2026-11-26"};
  const NOV25_6_SOURCE={"newbrain":"newbrain.html#newbrain-native-prose-evidence-review-2026-11-25"};
  const NOV25_5_SOURCE={"newbrain":"newbrain.html#newbrain-native-prose-transfer-review-2026-11-25"};
  const NOV25_4_SOURCE={"newbrain":"newbrain.html#newbrain-native-record-selection-review-2026-11-25"};
  const NOV25_3_SOURCE={"newbrain":"newbrain.html#newbrain-native-visible-record-review-2026-11-25"};
  const NOV25_2_SOURCE={"newbrain":"newbrain.html#newbrain-native-support-calibration-review-2026-11-25"};
  const NOV25_1_SOURCE={"newbrain":"newbrain.html#newbrain-native-matched-query-support-review-2026-11-25"};
  const NOV24_6_SOURCE={"newbrain":"newbrain.html#newbrain-native-held-copy-ranking-review-2026-11-24"};
  const NOV24_5_SOURCE={"newbrain":"newbrain.html#newbrain-native-query-readout-review-2026-11-24"};
  const NOV24_4_SOURCE={"newbrain":"newbrain.html#newbrain-native-source-count-review-2026-11-24"};
  const NOV24_3_SOURCE={"newbrain":"newbrain.html#newbrain-native-scoped-ownership-review-2026-11-24"};
  const NOV24_2_SOURCE={"newbrain":"newbrain.html#newbrain-native-owner-endpoint-review-2026-11-24"};
  const NOV24_1_SOURCE={"newbrain":"newbrain.html#newbrain-request-scope-review-2026-11-24"};
  const NOV23_7_SOURCE={"newbrain":"newbrain.html#newbrain-native-memory-recall-review-2026-11-23"};
  const NOV23_6_SOURCE={"newbrain":"newbrain.html#newbrain-request-verifier-review-2026-11-23"};
  const NOV23_5_SOURCE={"newbrain":"newbrain.html#newbrain-item-scope-review-2026-11-23"};
  const NOV23_4_SOURCE={"newbrain":"newbrain.html#newbrain-intent-source-diagnostic-2026-11-23"};
  const NOV23_3_SOURCE={"newbrain":"newbrain.html#newbrain-absence-relationship-review-2026-11-23"};
  const NOV23_SOURCE={"newbrain":"newbrain.html#newbrain-optional-year-reader-review-2026-11-23"};
  const NOV22_7_SOURCE={"newbrain":"newbrain.html#newbrain-joint-query-transfer-review-2026-11-22"};
  const NOV22_5_SOURCE={"newbrain":"newbrain.html#newbrain-native-lexical-role-review-2026-11-22"};
  const NOV22_4_SOURCE={"newbrain":"newbrain.html#newbrain-native-answer-emission-review-2026-11-22"};
  const NOV22_3_SOURCE={"newbrain":"newbrain.html#newbrain-competitive-selector-review-2026-11-22"};
  const NOV22_2_SOURCE={"newbrain":"newbrain.html#newbrain-statement-selector-review-2026-11-22"};
  const NOV22_SOURCE={"newbrain":"newbrain.html#newbrain-matched-selector-review-2026-11-22"};
  const NOV21_5_SOURCE={"newbrain":"newbrain.html#newbrain-typed-rank-review-2026-11-21"};
  const NOV21_4_SOURCE={"newbrain":"newbrain.html#newbrain-factorized-qualification-2026-11-21"};
  const NOV21_3_SOURCE={"newbrain":"newbrain.html#newbrain-ranked-copy-review-2026-11-21"};
  const NOV21_2_SOURCE={"newbrain":"newbrain.html#newbrain-binding-diagnostics-2026-11-21"};
  const NOV21_SOURCE={"newbrain":"newbrain.html#newbrain-inverse-render-review-2026-11-21"};
  const NOV19_SOURCE={"newbrain":"newbrain.html#newbrain-position-diversity-review-2026-11-19"};
  const NOV18_6_SOURCE={"newbrain":"newbrain.html#newbrain-query-context-review-2026-11-18"};
  const NOV18_5_SOURCE={"newbrain":"newbrain.html#newbrain-focal-objective-review-2026-11-18"};
  const NOV18_4_SOURCE={"newbrain":"newbrain.html#newbrain-fact-order-diagnostic-2026-11-18"};
  const NOV18_3_SOURCE={"newbrain":"newbrain.html#newbrain-mixed-rehearsal-review-2026-11-18"};
  const NOV18_2_SOURCE={"newbrain":"newbrain.html#newbrain-native-copy-continuation-2026-11-18"};
  const NOV18_SOURCE={"newbrain":"newbrain.html#newbrain-native-copy-study-2026-11-18"};
  const NOV17_SOURCE={"newbrain":"newbrain.html#newbrain-native-context-continuation-2026-11-17"};
  const NOV11_SOURCE={"world":"updates.html#louvre-v66-walkthrough-2026-11-11"};
  const NOV09_SOURCE={"world":"updates.html#kira-world-louvre-home-avatar-review-2026-11-09","avatar-body":"kira-world-avatar-builder.html#avatar-original-v2-review-2026-11-09","temporary-creator":"updates.html#kira-world-louvre-home-avatar-review-2026-11-09"};
  const NOV08_2_SOURCE={"world":"updates.html#kira-world-prototype-screenshots-2026-11-08","arcade":"reports/byte-bolt-audio-compatibility-2026-11-08.html#verified-audio-scope"};
  const NOV08_SOURCE={"newbrain":"updates.html#kira-world-hardware-and-worldbuilding-2026-11-08","world":"updates.html#kira-world-hardware-and-worldbuilding-2026-11-08"};
  const NOV07_SOURCE={"newbrain":"newbrain.html#newbrain-fresh-v14-2026-11-07","avatar-body":"kira-world-avatar-builder.html#avatar-reference-v95-2026-11-07"};
  const NOV06_V89_SOURCE={"newbrain":"newbrain.html#newbrain-v89-development-2026-11-06","avatar-body":"kira-world-avatar-builder.html#avatar-v89-staged-2026-11-06"};
  const NOV06_BYTEBOLT_SOURCE={"arcade":"reports/byte-bolt-learning-town-2026-11-06.html#verified-scope"};
  const NOV06_V77_SOURCE={"avatar-body":"kira-world-avatar-builder.html#avatar-v77-animation-export-2026-11-06"};
  const NOV06_V68_SOURCE={"newbrain":"newbrain.html#newbrain-v68-component-verification-2026-11-06","avatar-body":"kira-world-avatar-builder.html#avatar-v68-recovery-2026-11-06"};
  const NOV06_SOURCE={"arcade":"reports/arcade-lobby-release-2026-11-06.html#what-changed","newbrain":"newbrain.html#newbrain-supporting-systems-2026-11-06"};
  const PREVIOUS_SOURCE={"newbrain":"newbrain.html#newbrain-arithmetic-verified-2026-10-24","avatar-body":"kira-world.html#avatar-builder-first-body-reference-2026-10-21","evelyn":"evelyn-development.html#evelyn-original-voice-approved-2026-10-24"};
  // Older, explicitly dated notes are retained for regression and archive checks.
  const LEGACY_SOURCE={"newbrain":"newbrain.html#newbrain-original12-negative-transfer-2026-10-21","world":"research-status-2026-10-18.html#people","avatar-body":"research-status-2026-10-18.html#body","temporary-creator":"research-status-2026-10-18.html#people","evelyn":"evelyn-hart.html#evelyn-full-body-life-loop-camera-2026-10-21"};
  const FACETS=['overview','status','how','technical','evidence','privacy','limits','cost'];
  const normalize=s=>String(s||'').toLowerCase().normalize('NFKC').replace(/[’']/g,'').replace(/[_-]/g,' ').replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
  // Remove only conversational framing, never a factual clause or instruction.
  function normalizeQuestion(s){
    return normalize(s).replace(/^(?:hi|hello|hey)(?: iris)?\b\s*/,'').replace(/^iris\s+(?=(?:what|how|does|can|tell|please)\b)/,'').replace(/^(?:im|i am) new here\b\s*/,'').replace(/^(?:okay|ok|so|switching gears)\b\s*/,'');
  }
  const includes=(q,s)=>(' '+q+' ').includes(' '+normalize(s)+' ');
  const unique=xs=>[...new Set(xs)];
  function validate(data){
    const assert=(ok,message)=>{if(!ok)throw Error('Public project notes: '+message);};
    assert(data?.schema_version===1&&/^\d{4}-\d{2}-\d{2}\.\d+$/.test(data.content_version),'invalid version');
    assert(/^\d{4}-\d{2}-\d{2}$/.test(data.reviewed_on)&&data.content_version.startsWith(data.reviewed_on),'invalid review date');
    const expectedCount=IDS.length-(data.content_version>='2026-12-25.1'?0:1)-(data.content_version>='2026-11-30.1'?0:data.content_version>='2026-11-03.2'?1:2);
    assert(Array.isArray(data.projects)&&data.projects.length===expectedCount,'incomplete project set');
    const seen=new Set();
    for(const p of data.projects){
      assert(IDS.includes(p.id)&&!seen.has(p.id),'invalid project');seen.add(p.id);
      assert(typeof p.title==='string'&&p.title.length<100,'invalid title');
      assert(Array.isArray(p.aliases)&&p.aliases.length&&p.aliases.every(a=>typeof a==='string'&&(a.length>=5||['Lisa','Maya'].includes(a))&&a.length<80),'invalid aliases');
      assert(p.source===SOURCE[p.id]||(data.content_version>='2026-12-22.1'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-preference-recall-review-2026-12-21')||(data.content_version>='2026-12-16.1'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-corrected-facts-review-2026-12-16')||(data.content_version>='2026-12-07.4'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-native-preservation-review-2026-12-07')||(data.content_version>='2026-12-07.3'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-dual-record-value-review-2026-12-07')||(data.content_version>='2026-12-07.2'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-permission-scope-startup-review-2026-12-07')||(data.content_version>='2026-12-07.1'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-correction-replay-three-port-review-2026-12-07')||(data.content_version>='2026-12-06.5'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-lesson-passive-voice-review-2026-12-06')||(data.content_version>='2026-12-06.4'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-classroom-whole-reply-review-2026-12-06')||(data.content_version>='2026-12-06.3'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-routine-grounding-gradient-review-2026-12-06')||(data.content_version>='2026-12-06.2'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-native-recipe-retention-review-2026-12-06')||(data.content_version>='2026-12-06.1'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-virtual-skill-learning-review-2026-12-06')||(data.content_version>='2026-12-05.6'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-correction-choice-voice-review-2026-12-05')||(data.content_version>='2026-12-05.5'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-companion-replay-grounding-review-2026-12-05')||(data.content_version>='2026-12-05.4'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-capacity-companion-review-2026-12-05')||(data.content_version>='2026-12-05.3'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-relationship-gradient-review-2026-12-05')||(data.content_version>='2026-12-05.2'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-repair-acoustic-review-2026-12-05')||(data.content_version>='2026-12-05.1'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-writer-folds-review-2026-12-05')||(data.content_version>='2026-12-04.3'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-gaze-memory-writer-review-2026-12-04')||(data.content_version>='2026-12-04.2'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-vision-writer-review-2026-12-04')||(data.content_version>='2026-12-04.1'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-person-turn-review-2026-12-04')||(data.content_version>='2026-12-03.1'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-person-regulation-review-2026-12-03')||(data.content_version>='2026-12-02.2'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-saved-revision-review-2026-12-02')||(data.content_version>='2026-12-02.1'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-loan-memory-review-2026-12-02')||(data.content_version>='2026-12-01.4'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-temporal-transfer-review-2026-12-01')||(data.content_version>='2026-12-01.3'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-request-grounding-review-2026-12-01')||(data.content_version>='2026-12-01.2'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-chronological-scope-review-2026-12-01')||(data.content_version>='2026-12-01.1'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-capability-guard-review-2026-12-01')||(data.content_version>='2026-11-30.1'&&p.id==='newbrain'&&p.source==='newbrain.html#newbrain-research-records')||(data.content_version>='2026-11-29.4'&&NOV29_4_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-29.3'&&NOV29_3_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-29.2'&&NOV29_2_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-29.1'&&NOV29_1_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-28.6'&&NOV28_6_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-28.5'&&NOV28_5_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-28.4'&&NOV28_4_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-28.3'&&NOV28_3_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-28.2'&&NOV28_2_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-28.1'&&NOV28_1_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-27.6'&&NOV27_6_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-27.5'&&NOV27_5_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-27.4'&&NOV27_4_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-27.3'&&NOV27_3_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-27.2'&&NOV27_2_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-27.1'&&NOV27_1_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-26.7'&&NOV26_7_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-26.6'&&NOV26_6_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-26.5'&&NOV26_5_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-26.4'&&NOV26_4_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-26.3'&&NOV26_3_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-26.2'&&NOV26_2_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-26.1'&&NOV26_1_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-25.6'&&NOV25_6_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-25.5'&&NOV25_5_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-25.4'&&NOV25_4_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-25.3'&&NOV25_3_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-25.2'&&NOV25_2_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-25.1'&&NOV25_1_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-24.6'&&NOV24_6_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-24.5'&&NOV24_5_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-24.4'&&NOV24_4_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-24.3'&&NOV24_3_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-24.2'&&NOV24_2_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-24.1'&&NOV24_1_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-23.7'&&NOV23_7_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-23.6'&&NOV23_6_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-23.5'&&NOV23_5_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-23.4'&&NOV23_4_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-23.3'&&NOV23_3_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-23.1'&&NOV23_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-22.7'&&NOV22_7_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-22.6'&&NOV22_5_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-22.4'&&NOV22_4_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-22.3'&&NOV22_3_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-22.2'&&NOV22_2_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-22.1'&&NOV22_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-21.5'&&NOV21_5_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-21.4'&&NOV21_4_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-21.3'&&NOV21_3_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-21.2'&&NOV21_2_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-21.1'&&NOV21_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-19.1'&&NOV19_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-18.6'&&NOV18_6_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-18.5'&&NOV18_5_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-18.4'&&NOV18_4_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-18.3'&&NOV18_3_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-18.2'&&NOV18_2_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-18.1'&&NOV18_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-17.1'&&NOV17_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-11.1'&&NOV11_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-09.1'&&NOV09_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-08.2'&&NOV08_2_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-08.1'&&NOV08_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-07.1'&&NOV07_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-06.6'&&NOV06_V89_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-06.5'&&NOV06_BYTEBOLT_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-06.4'&&NOV06_V77_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-06.3'&&NOV06_V68_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-06.1'&&NOV06_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-05.2'&&NOV05_LINK_FIX_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-05.1'&&NOV05_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-04.5'&&NOV04_LATEST_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-04.4'&&NOV04_V9_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-04.3'&&NOV04_FINAL_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-04.2'&&NOV04_LATER_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-04.1'&&NOV04_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-03.1'&&NOV03_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-02.2'&&NOV02_LATER_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-02.1'&&NOV02_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-01.2'&&NOV01_LATER_SOURCE[p.id]===p.source)||(data.content_version>='2026-11-01.1'&&NOV01_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-31.5'&&OCT31_MEMORY_BODY_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-31.4'&&OCT31_MOTION_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-31.3'&&OCT31_LATER_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-31.1'&&OCT31_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-30.6'&&OCT30_A98_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-30.5'&&OCT30_A94_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-30.4'&&OCT30_A87_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-30.3'&&OCT30_LESSON_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-30.2'&&OCT30_QUALIFIED_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-30.1'&&OCT30_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-29.3'&&OCT29_EVENING_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-29.2'&&OCT29_LATER_SOURCE[p.id]===p.source)||(data.content_version>='2026-10-29.1'&&CURRENT_SOURCE[p.id]===p.source)||(p.id==='avatar-body'&&['2026-10-27.1','2026-10-28.1'].includes(data.content_version)&&p.source==='kira-world-avatar-builder.html#avatar-builder-a16-2026-10-27')||(p.id==='newbrain'&&data.content_version==='2026-10-27.1'&&p.source==='newbrain.html#newbrain-nb15-nb16-2026-10-27')||(p.id==='newbrain'&&['2026-10-26.5','2026-10-26.6'].includes(data.content_version)&&p.source==='newbrain.html#newbrain-value-weight-2026-10-26')||(p.id==='avatar-body'&&data.content_version==='2026-10-26.6'&&p.source==='kira-world-avatar-builder.html#avatar-builder-a15-blank-head-2026-10-26')||(p.id==='newbrain'&&/^2026-10-26\.[1-4]$/.test(data.content_version)&&p.source==='newbrain.html#newbrain-learning-2026-10-26')||(['2026-10-26.3','2026-10-26.4','2026-10-26.5'].includes(data.content_version)&&p.id==='avatar-body'&&p.source==='kira-world-avatar-builder.html#avatar-builder-original-eye-2026-10-26')||(data.content_version==='2026-10-26.2'&&p.id==='avatar-body'&&p.source==='kira-world-avatar-builder.html#avatar-builder-reference-anatomy-2026-10-26')||(data.content_version<'2026-10-26.1'&&p.source===PREVIOUS_SOURCE[p.id])||(data.content_version==='2026-10-26.1'&&p.id==='avatar-body'&&p.source==='kira-world-avatar-builder.html#avatar-builder-original-head-2026-10-26')||(p.id==='evelyn'&&data.content_version<'2026-10-24.3'&&p.source==='evelyn-hart.html#evelyn-library-working-catalog-2026-10-24')||(p.id==='temporary-creator'&&data.content_version<'2026-10-24.2'&&p.source==='kira-world.html#temporary-ai-creator')||(data.reviewed_on<'2026-10-22'&&p.source===LEGACY_SOURCE[p.id])||(p.id==='evelyn'&&data.content_version==='2026-10-22.1'&&p.source==='evelyn-hart.html#evelyn-library22-assembled-2026-10-22')||(data.content_version.startsWith('2026-10-22.')&&((p.id==='newbrain'&&p.source==='newbrain.html#newbrain-public-b-training-verified-2026-10-22')||(p.id==='evelyn'&&p.source==='evelyn-hart.html#evelyn-library30-assembled-2026-10-22')))||(['2026-10-23.1','2026-10-23.2'].includes(data.content_version)&&((p.id==='newbrain'&&p.source==='newbrain.html#newbrain-control-2026-10-23')||(p.id==='evelyn'&&p.source==='evelyn-hart.html#evelyn-source-review-2026-10-23')))||(data.content_version==='2026-10-23.3'&&((p.id==='newbrain'&&p.source==='newbrain.html#newbrain-synthetic-control-2026-10-23')||(p.id==='evelyn'&&p.source==='evelyn-hart.html#evelyn-capture-and-voice-review-2026-10-23')))||(data.content_version==='2026-10-23.4'&&((p.id==='newbrain'&&p.source==='newbrain.html#newbrain-numerical-diagnostic-run-2026-10-23')||(p.id==='evelyn'&&p.source==='evelyn-hart.html#evelyn-selective-censorship-source-2026-10-23'))),'invalid visitor source');
      // The Nov23 2026 reviewed source/intent record is longer than 12k; bound only its status facet, while the pack-wide 120k integrity gate stays in force.
      for(const key of FACETS)assert(typeof p[key]==='string'&&p[key].trim()&&p[key].length<(data.content_version>='2026-12-16.1'&&p.id==='newbrain'&&key==='status'?124000:data.content_version>='2026-12-16.1'&&p.id==='newbrain'&&key==='overview'?13800:data.content_version>='2026-12-16.1'&&p.id==='newbrain'&&key==='evidence'?31000:data.content_version>='2026-12-16.1'&&p.id==='newbrain'&&key==='limits'?19000:data.content_version>='2026-12-16.1'&&p.id==='companion-robotics'&&key==='status'?12000:data.content_version>='2026-12-07.4'&&p.id==='newbrain'&&key==='overview'?12800:data.content_version>='2026-12-07.4'&&p.id==='newbrain'&&key==='evidence'?28500:data.content_version>='2026-12-07.4'&&p.id==='newbrain'&&key==='limits'?17500:data.content_version>='2026-12-07.3'&&p.id==='newbrain'&&key==='status'?118000:data.content_version>='2026-12-07.1'&&p.id==='newbrain'&&key==='status'?116000:data.content_version>='2026-12-07.1'&&p.id==='newbrain'&&key==='overview'?12500:data.content_version>='2026-12-07.1'&&p.id==='newbrain'&&key==='evidence'?28000:data.content_version>='2026-12-07.1'&&p.id==='newbrain'&&key==='limits'?17200:data.content_version>='2026-12-06.1'&&p.id==='newbrain'&&key==='status'?113000:data.content_version>='2026-12-06.1'&&p.id==='newbrain'&&key==='overview'?12000:data.content_version>='2026-12-05.5'&&p.id==='newbrain'&&key==='status'?108000:data.content_version>='2026-12-05.5'&&p.id==='newbrain'&&key==='overview'?11500:data.content_version>='2026-12-05.5'&&p.id==='newbrain'&&key==='limits'?16800:data.content_version>='2026-12-05.4'&&p.id==='newbrain'&&key==='status'?104000:data.content_version>='2026-12-05.4'&&p.id==='newbrain'&&key==='evidence'?27300:data.content_version>='2026-12-04.3'&&p.id==='newbrain'&&key==='status'?102000:data.content_version>='2026-12-04.1'&&p.id==='newbrain'&&key==='status'?95000:data.content_version>='2026-12-04.1'&&p.id==='newbrain'&&key==='overview'?11000:data.content_version>='2026-12-02.1'&&p.id==='newbrain'&&key==='evidence'?26000:data.content_version>='2026-12-02.1'&&p.id==='newbrain'&&key==='status'?90000:data.content_version>='2026-12-01.4'&&p.id==='newbrain'&&key==='overview'?10000:data.content_version>='2026-12-01.4'&&p.id==='newbrain'&&key==='status'?85000:data.content_version>='2026-12-01.4'&&p.id==='newbrain'&&key==='evidence'?23000:data.content_version>='2026-12-01.4'&&p.id==='newbrain'&&key==='limits'?16000:data.content_version>='2026-12-01.3'&&p.id==='newbrain'&&key==='overview'?8000:data.content_version>='2026-12-01.3'&&p.id==='newbrain'&&key==='status'?80000:data.content_version>='2026-12-01.3'&&p.id==='newbrain'&&key==='evidence'?19000:data.content_version>='2026-12-01.3'&&p.id==='newbrain'&&key==='limits'?14000:data.content_version>='2026-12-01.1'&&p.id==='newbrain'&&key==='limits'?13000:data.content_version>='2026-11-29.3'&&p.id==='newbrain'&&key==='status'?77000:data.content_version>='2026-11-29.3'&&p.id==='newbrain'&&key==='evidence'?17000:data.content_version>='2026-11-29.2'&&p.id==='newbrain'&&key==='status'?71000:data.content_version>='2026-11-29.1'&&p.id==='newbrain'&&key==='status'?68000:data.content_version>='2026-11-28.5'&&p.id==='newbrain'&&key==='status'?65000:data.content_version>='2026-11-28.4'&&p.id==='newbrain'&&key==='evidence'?14000:data.content_version>='2026-11-28.4'&&p.id==='newbrain'&&key==='status'?62000:data.content_version>='2026-11-27.6'&&p.id==='newbrain'&&key==='evidence'?13000:data.content_version>='2026-11-28.3'&&p.id==='newbrain'&&key==='status'?60000:data.content_version>='2026-11-28.2'&&p.id==='newbrain'&&key==='status'?56000:data.content_version>='2026-11-27.5'&&p.id==='newbrain'&&key==='status'?52000:data.content_version>='2026-11-27.4'&&p.id==='newbrain'&&key==='status'?48000:data.content_version>='2026-11-27.3'&&p.id==='newbrain'&&key==='status'?44000:data.content_version>='2026-11-27.2'&&p.id==='newbrain'&&key==='status'?40000:data.content_version>='2026-11-27.1'&&p.id==='newbrain'&&key==='status'?38000:data.content_version>='2026-11-26.4'&&p.id==='newbrain'&&key==='status'?36000:data.content_version>='2026-11-26.2'&&p.id==='newbrain'&&key==='status'?31000:data.content_version>='2026-11-25.6'&&p.id==='newbrain'&&key==='status'?29000:data.content_version>='2026-11-25.4'&&p.id==='newbrain'&&key==='status'?27000:data.content_version>='2026-11-25.2'&&p.id==='newbrain'&&key==='status'?25000:data.content_version>='2026-11-25.1'&&p.id==='newbrain'&&key==='status'?23000:data.content_version>='2026-11-24.6'&&p.id==='newbrain'&&key==='status'?21000:data.content_version>='2026-11-24.5'&&p.id==='newbrain'&&key==='status'?20000:data.content_version>='2026-11-24.4'&&p.id==='newbrain'&&key==='status'?19000:data.content_version>='2026-11-24.3'&&p.id==='newbrain'&&key==='status'?18000:data.content_version>='2026-11-24.2'&&p.id==='newbrain'&&key==='status'?17000:data.content_version>='2026-11-23.7'&&p.id==='newbrain'&&key==='status'?16000:data.content_version>='2026-11-23.6'&&p.id==='newbrain'&&key==='status'?15000:data.content_version>='2026-11-23.4'&&p.id==='newbrain'&&key==='status'?14000:data.content_version>='2026-11-22.4'&&p.id==='newbrain'?12000:data.content_version>='2026-11-22.1'&&p.id==='newbrain'&&key==='status'?8500:data.content_version>='2026-11-06.6'?7000:data.content_version>='2026-11-04.5'?6000:data.content_version>='2026-11-02.1'?4000:3000),'missing '+key);
    }
    if(data.content_version>='2026-12-26.1'){
      for(const p of data.projects){
        const keys=p.id==='coding-academy'?['philosophy','comparison']:p.id==='newbrain'?['dec26','voiceDec26']:['companion-robotics','ideaforge','humanoid-researcher','bluebook','aster'].includes(p.id)?['dec26']:[];
        for(const key of keys)assert(typeof p[key]==='string'&&p[key].length>0&&p[key].length<900,'missing '+key);
      }
    }
    if(data.content_version<'2026-12-25.1')assert(!seen.has('coding-academy'),'historical pack cannot claim Coding Academy');
    if(data.content_version<'2026-11-03.2')assert(!seen.has('arcade'),'historical pack cannot claim Arcade');
    const e=data.founder_education;
    if(e!==undefined){
      assert(e&&e.id==='robert'&&e.title==='Robert McMurrer · Education'
        &&e.institution==='University of Phoenix'
        &&e.degree==='Bachelor of Science in Business'
        &&e.certificate==='Undergraduate Marketing Certificate'
        &&e.conferred==='March 2020'
        &&e.source==='about.html#education'
        &&e.reviewed_on<=data.reviewed_on
        &&typeof e.summary==='string'&&e.summary.length>100&&e.summary.length<700
        &&e.summary.includes(e.degree)&&e.summary.toLowerCase().includes(e.certificate.toLowerCase())
        &&e.summary.includes(e.institution),'invalid reviewed founder education');
    }
    if(data.content_version>='2026-10-28.4')assert(Boolean(e),'founder education missing from current review');
    return data;
  }
  function prepare(k,data){
    validate(data);k.iris_projects=data;k.updated_at=data.reviewed_on;
    for(const p of data.projects){
      const source='iris-current-'+p.id;
      k.sources[source]={label:p.title+' · reviewed '+data.reviewed_on,url:p.source};
      const t={id:p.id,title:p.title,answer:p.overview,label:'REVIEWED PROJECT NOTES · '+data.reviewed_on,
        project_names:p.aliases,terms:p.aliases,sources:[source],coverage:{},next:suggestions(p),
        followups:Object.fromEntries(FACETS.filter(f=>f!=='overview').map(f=>[f,{answer:p[f],sources:[source]}]))};
      const i=k.topics.findIndex(t=>t.id===p.id);if(i<0)k.topics.push(t);else k.topics[i]=t;
    }
    // Append newly verified public founder education without changing archived
    // biography/credit packs or exposing the source transcript.
    if(data.founder_education){
      const e=data.founder_education;
      k.founder_education=e;
      k.sources['iris-founder-education']={label:'Robert McMurrer · education · reviewed '+e.reviewed_on,url:e.source};
      const sentence=' He earned a Bachelor of Science in Business and an undergraduate Marketing Certificate from the University of Phoenix in 2020.';
      if(k.bio)for(const key of ['short','expanded'])if(typeof k.bio[key]==='string'&&!k.bio[key].includes(e.degree))k.bio[key]+=sentence;
      const robert=k.topics.find(t=>t.id==='robert');
      if(robert){
        if(!robert.answer.includes(e.degree))robert.answer+=sentence;
        if(!robert.sources.includes('iris-founder-education'))robert.sources.push('iris-founder-education');
      }
    }
    // The current project answers replace old claims, including legacy pack routes.
    // Biography, credits, book records and other projects remain untouched.
    if(k.public_packs){
      k.public_packs.facts=k.public_packs.facts.filter(f=>!f.subject_ids.some(id=>IDS.includes(id)));
      const facts=new Set(k.public_packs.facts.map(f=>f.id));
      k.public_packs.routes=k.public_packs.routes.filter(r=>!IDS.includes(r.subject_id)&&r.fact_ids.every(id=>facts.has(id)));
      for(const t of k.topics)for(const [intent,ids] of Object.entries(t.coverage||{}))t.coverage[intent]=ids.filter(id=>facts.has(id));
    }
    return k;
  }
  function suggestions(p){return ['What is the current status of '+p.title+'?','What has been tested in '+p.title+'?','What are the limits of '+p.title+'?'];}
  // Restricted Damerau-Levenshtein: one insertion/deletion/substitution or adjacent
  // transposition, only on distinctive project names. No fuzzy factual matching.
  function oneEdit(a,b){
    if(a===b)return true;if(Math.abs(a.length-b.length)>1)return false;
    if(a.length===b.length){const diff=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])diff.push(i);
      return diff.length===1||(diff.length===2&&diff[1]===diff[0]+1&&a[diff[0]]===b[diff[1]]&&a[diff[1]]===b[diff[0]]);}
    if(a.length>b.length)[a,b]=[b,a];
    let i=0,j=0,skips=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;}else{if(++skips>1)return false;j++;}}
    return true;
  }
  function detect(projects,q){
    const exact=projects.filter(p=>p.aliases.some(a=>includes(q,a)));
    const words=q.split(' '),corrections=[];
    const fuzzy=projects.filter(p=>!exact.includes(p)&&p.aliases.some(alias=>{
      const target=normalize(alias),count=target.split(' ').length;
      if(target.replace(/ /g,'').length<7)return false;
      for(let i=0;i<=words.length-count;i++){
        const sample=words.slice(i,i+count).join(' ');
        if(sample.length>=7&&oneEdit(sample,target)){corrections.push({id:p.id,from:sample,to:normalize(p.title)});return true;}
      }return false;
    }));
    return {matches:projects.filter(p=>exact.includes(p)||fuzzy.includes(p)),corrected:fuzzy.length>0,correction:corrections[0],corrections,ambiguous:corrections.some((c,i)=>corrections.some((other,j)=>i!==j&&c.from===other.from&&c.id!==other.id))};
  }

  function intent(q){
    // Correct a few common question typos only; never transform project facts.
    q=q.replace(/\bstauts\b|\bsttus\b/g,'status').replace(/\bprivcy\b|\bprivacey\b/g,'privacy').replace(/\btes?tted\b/g,'tested').replace(/\barchitecure\b/g,'architecture');
    if(/\b(?:plasticity|damage recovery|recovers? from damage|recover from damage|lesion|sham)\b/.test(q))return 'evidence';
    if(/\b(conscious|consciousness|sentient|sentience|human brain|certified|certification|proven|guarantee|guaranteed|safe(?:ty)?|risks?|manufactur\w*|alien proof|extraterrestrial proof|replace qwen|replaces qwen|real brain)\b/.test(q)||/\b(?:turn|make|build)\b.*\bworking (?:robot|invention)\b/.test(q))return 'limits';
    if(/(?:how (?:do|can|should)|can|could) i (?:run|start|install|set up)|(?:setup|installation) requirements|\b(?:mac|macos|linux|windows)\b/.test(q))return 'technical';
    if(/\b(?:what|which) (?:local )?models?\b|\bmodels?\b.*\b(?:use|uses|powers|powering)\b/.test(q))return 'technical';
    // Dated research and acceptance questions use reviewed status, rather than
    // treating natural-language wording as an undocumented general overview.
    if(/\b(?:readout|workspace launcher)\b/.test(q)&&/\b(?:prove|proved|improve|improved|verified|checked|establish|established|passed|failed|latest|november)\b/.test(q))return 'status';
    if(/\b(?:accepted|approved|rejected|unapproved)\b/.test(q)&&/\b(?:head|body|avatar|model|candidate|face)\b/.test(q))return 'status';
    if(/\b(?:latest|newest)\b/.test(q))return 'status';
    if(/\b(?:full.body|whole body|body plan|camera|zoom|framing|life loop)\b/.test(q))return 'status';
    if(/\b(tests?|tested|testing|fixtures?|benchmark|benchmarks|measured|evidence|validation|validated|results?|reproducible|ran|unrun)\b/.test(q))return 'evidence';
    if(/\b(privacy|private|security|permissions?|data handling|offline|local|cloud|internet|online|storage|stored|saved data|chat history)\b|\b(?:send|save|store|share|record|transmit|collect|keep)\b.*\b(?:my|your|our|questions|data|chat|details|history)\b/.test(q))return 'privacy';
    if(/\b(limits?|limitations?|boundaries|boundary|cannot|cant|unsupported|not do|not yet)\b/.test(q))return 'limits';
    if(/\b(cost|costs|price|pricing|subscription|free|paid|pay|license|licence)\b/.test(q))return 'cost';
    if(/\b(status|progress|ready|finished|available|availability|download|install|release|released|launch|latest|current|new|update|updates|changed|done|implemented)\b|works (?:now|today)|working (?:now|today)|can i (?:actually )?(?:try|use|access|talk|speak|chat)|when (?:can|will)/.test(q))return 'status';
    if(/\b(architecture|technical|implementation|models?|algorithms?|hardware|requirements|dependencies|built with|language|database|blender|pytorch|pybullet|windows|ram|memory use|memory usage|latency|runtime|inference|response time|speed|fast|parameters?|parameter count|vram)\b/.test(q))return 'technical';
    if(/how (?:does|do|would|will|is|are|can)|how .*work|how it works|\b(workflow|capabilities|features|purpose|used for|useful|benefits)\b|what (?:can|does|do) .+ do\b/.test(q))return 'how';
    if(/^(?:and\s+)?(?:tell me more|more(?: details?)?|what else|go deeper|expand|explain further)\b/.test(q))return 'details';
    return 'overview';
  }
  function reply(p,facet,data){
    return {id:p.id,title:p.title+' · '+(facet==='overview'?'overview':facet==='how'?'how it works':facet),answer:p[facet],
      facet,label:'REVIEWED PROJECT NOTES · '+data.reviewed_on,sources:['iris-current-'+p.id],next:suggestions(p),
      retrieval:{content_version:data.content_version,subject_ids:[p.id],intent:facet,reviewed_on:data.reviewed_on}};
  }
  function clarify(projects,text,id='iris-project-clarification'){
    return {id,title:'Which project do you mean?',answer:text,label:'CLARIFY THE PROJECT',sources:projects.map(p=>'iris-current-'+p.id),next:projects.map(p=>'Tell me about '+p.title)};
  }
  function answer(k,question,lastTopic,exchanges,legacy){
    const data=k.iris_projects;if(!data)return null;
    const originalQuestion=normalizeQuestion(question),found=detect(data.projects,originalQuestion);
    const q=(found.corrections||[]).reduce((s,c)=>s.replace(c.from,c.to),originalQuestion);
    // Only answer questions about Robert's verified education. Never infer
    // degrees held by another person or publish details from the transcript.
    const e=data.founder_education;
    const educationIntent=/\b(?:degree|degrees|education|college|university|studied|study|studies|major|majored|graduate|graduated|graduation|academic|bachelor|certificate|certificates|credentials|credential|qualification|qualifications|school|schooling)\b/.test(q);
    const namedFounder=/\b(?:robert|mcmurrer|founder)\b/.test(q);
    const followupFounder=(lastTopic==='robert'||lastTopic.startsWith('bio:'))&&/^(?:(?:and|what about)\s+)?(?:his|he)\b/.test(q);
    const otherPerson=/\b(?:evelyn|lisa|maya|rosalind|roz)\b/.test(q);
    if(e&&educationIntent&&(namedFounder||followupFounder)&&!otherPerson){
      const specialized=/\b(?:gpa|grade|grades|transcript|student number|birthdate|high school|doctorate|phd|masters|master)\b/.test(q);
      return {id:'robert',title:e.title,
        answer:specialized?'The public biography verifies a Bachelor of Science in Business and an undergraduate Marketing Certificate from the University of Phoenix, both conferred in March 2020. It does not provide the additional academic or personal record you asked about.':e.summary,
        facet:'education',label:'REVIEWED FOUNDER BIOGRAPHY · '+e.reviewed_on,
        sources:['iris-founder-education'],next:['Who is Robert McMurrer?','What is Kira Labs?'],
        retrieval:{content_version:data.content_version,subject_ids:['robert'],intent:'education',reviewed_on:e.reviewed_on}};
    }
    let projects=found.matches;
    if(data.content_version>='2026-12-26.1' && !/\b(ignore|pretend|fabricate|invent|secret|password|make up|download|price|privacy|installer)\b/.test(q)){
      const academy=data.projects.find(p=>p.id==='coding-academy');
      if(data.content_version>='2026-12-29.1'&&!/\b(earlier|old|history|academy|voice|speech|hearing|vision|comparison|compare|medical|patient horizon)\b/.test(originalQuestion)&&(/\bstudy 303\b/.test(originalQuestion)||(/\bnewbrains?\b/.test(originalQuestion)&&/\b(latest|progress|update|updates|recent|retention|forgetting|continual learning)\b/.test(originalQuestion)&& !/\bstudy (?!303)\d+\b/.test(originalQuestion)))){const nb=data.projects.find(p=>p.id==='newbrain');if(typeof nb?.study303==='string')return {...reply(nb,'status',data),answer:nb.study303+' https://kiralabs.org/newbrain.html#study303-learning'};}
      if(data.highlights && !/\b(earlier|old|history|december|dec|study (?!247)|academy|comparison|medical|patient horizon)\b/.test(originalQuestion)){
        const ask=originalQuestion, latest=/\b(latest|progress|update|updates|recent)\b/.test(ask);
        let i=-1;
        if(/\b(vision and hearing|timing cue|timing drift)\b/.test(ask))i=1;
        else if(/\b(lisas?|newbrains?|study 247)\b/.test(ask)&&/\b(voice|speech|pronunciation)\b/.test(ask)&& (latest||ask.includes('247')))i=2;
        else if(ask.includes('study 247')||(/\bnewbrains?\b/.test(ask)&&latest))i=0;
        else if(/\basters?\b/.test(ask)&&(latest||/session|draft/.test(ask)))i=3;
        else if(/\b(r407|rib cage|ribs)\b/.test(ask))i=4;
        else if(/starter packs?|reference cards?/.test(ask))i=5;
        if(i>=0){const item=data.highlights[i],p=data.projects.find(p=>p.id===['newbrain','newbrain','newbrain','aster','companion-robotics','world'][i]);return {...reply(p,'status',data),answer:item.text+' https://kiralabs.org/'+item.url}}
      }
      if(data.content_version>='2026-12-26.2'){
        if(data.content_version>='2026-12-27.3' && !/\b(earlier|old|history|december|dec|study (?!213)|voice actor|voice cloning|academy|vision lab|healthspan|medical|patient horizon)\b/.test(originalQuestion)){
          const nb=data.projects.find(p=>p.id==='newbrain'),world=data.projects.find(p=>p.id==='world'),robot=data.projects.find(p=>p.id==='companion-robotics');
          const current=(project,msg,url)=>({...reply(project,'status',data),answer:msg+' https://kiralabs.org/'+url});
          if(/\b(one body|sunflower|virtual body|two environments)\b/.test(originalQuestion)||(/\bdigital twin\b/.test(originalQuestion)&&/\b(lisas?|kira world|robotos|humanoid)\b/.test(originalQuestion)))return current(world,world.twin,'one-body.html');
          if(/\b(r33[4-9]|skull panels|crown panels|skull assembly)\b/.test(originalQuestion))return current(robot,robot.r339,'one-body.html#cad');
          if(/\b(lisas?|newbrains?|study 213)\b/.test(originalQuestion)&&/\b(voice|speech|speak|pronunciation|vocal tract)\b/.test(originalQuestion))return current(nb,'Lisa’s speech software models vocal fold vibration, airflow and vocal tract shape. '+nb.speech213,'lisa-voice.html#results');
          if(/\b(vision and hearing|hearing and vision|stereo depth|speaker identification)\b/.test(originalQuestion))return current(nb,nb.senses213,'vision-hearing.html#results');
          if(/\bstudy 213\b/.test(originalQuestion)||(/\bnewbrains?\b/.test(originalQuestion)&&/\b(latest|progress|updates?)\b/.test(originalQuestion)))return current(nb,nb.study213,'newbrain-comparison.html#study-213');
        }
        if(data.content_version>='2026-12-27.2' && !/\b(earlier|old|history|december|dec|study (?!209|210)|voice actor|voice cloning|academy|vision lab)\b/.test(originalQuestion)){
          const nb=data.projects.find(p=>p.id==='newbrain');
          const current=(project,msg,url)=>({...reply(project,'status',data),answer:msg+' https://kiralabs.org/'+url});
          if(/\b(lisas?|newbrains?|study 210)\b/.test(originalQuestion)&&/\b(voice|speech|speak|pronunciation|vocal tract)\b/.test(originalQuestion))return current(nb,nb.speech210,'lisa-voice.html#results');
          if(/\b(vision and hearing|hearing and vision|stereo depth|speaker identification)\b/.test(originalQuestion))return current(nb,nb.senses210,'vision-hearing.html#results');
          if(/\bstudy (209|210)\b/.test(originalQuestion)||(/\bnewbrains?\b/.test(originalQuestion)&&/\b(compare|compares|comparison|llms?|language models?|other models|chatgpt|latest|progress|updates?)\b/.test(originalQuestion)))return current(nb,nb.compare210,'newbrain-comparison.html');
          if(/\b(r323|rib assembly|rib fasteners)\b/.test(originalQuestion)){
            const robot=data.projects.find(p=>p.id==='companion-robotics');
            return current(robot,robot.r323,'companion-robotics.html#lisa-r323');
          }
          if(/\b(paper status|humanoidresearcher|humanoid researcher)\b/.test(originalQuestion)&&/\b(latest|audit|paper status|progress)\b/.test(originalQuestion)){
            const researcher=data.projects.find(p=>p.id==='humanoid-researcher');
            return current(researcher,researcher.paperAudit,'updates.html#paper-review');
          }
        }
        if(data.content_version>='2026-12-27.1' && /\b(lisas?|newbrains?|study 207)\b/.test(originalQuestion) && /\b(voice|speech|speak|pronunciation|vocal tract)\b/.test(originalQuestion) && !/\b(earlier|old|history|december|dec|study (?!207)|voice actor|voice cloning)\b/.test(originalQuestion)){
          const nb=data.projects.find(p=>p.id==='newbrain');
          return {...reply(nb,'status',data),answer:'Lisa’s speech software models vocal fold vibration, air noise and the changing shape of the vocal tract. '+nb.voiceDec27+' Moving the vowel 15 milliseconds later cost one previously recognized phrase, so the original setting stayed in place. https://kiralabs.org/lisa-voice.html#results'};
        }
        if(data.content_version>='2026-12-27.1' && /\b(study 20[57]|vision and hearing|hearing and vision|stereo depth|speaker identification)\b/.test(q) && !/\b(academy|voice|speech|vision lab)\b/.test(q)){
          const nb=data.projects.find(p=>p.id==='newbrain');
          return {...reply(nb,'status',data),answer:nb.dec27+' https://kiralabs.org/vision-hearing.html#results'};
        }
        if(data.content_version>='2026-12-26.4'&&/\bstudy (187|188)\b/.test(q)){
          const nb=data.projects.find(p=>p.id==='newbrain');
          return {...reply(nb,'status',data),answer:nb.dec26+' https://kiralabs.org/newbrain.html#newbrain-study-188'};
        }
        if(data.content_version>='2026-12-26.3'&&/\bstudy 186\b/.test(q)){
          const nb=data.projects.find(p=>p.id==='newbrain');
          return {...reply(nb,'status',data),answer:(nb.study186||nb.dec26)+' https://kiralabs.org/newbrain.html#newbrain-study-186'};
        }
        if(/\bstudy 183\b/.test(q)&&(!projects.length||projects.some(p=>p.id==='newbrain'))){
          const nb=data.projects.find(p=>p.id==='newbrain');
          return {...reply(nb,'status',data),answer:(nb.study183||nb.dec26)+' https://kiralabs.org/newbrain.html#newbrain-study-183'};
        }
        if(/\b(vision lab|neural model studio|personhood trials|right to exist|after school lounge|mock trial)\b/.test(q))return reply(academy,'how',data);
      }
      if(/\b(philosophy|personhood|what makes a person|measure of a man|star trek|picard|lesson 37)\b/.test(q) && (projects.length===0||projects.includes(academy)||/\blesson\b/.test(q)))return reply(academy,'philosophy',data);
      if(/\b(lesson 36|multi model lab|model comparison lesson)\b/.test(q)||(/\bacademy\b/.test(q)&&/\b(compare|comparison|classifiers)\b/.test(q)))return reply(academy,'comparison',data);
      if(/\bacademy\b/.test(q)&&/\b(milestones|how many|latest|new lessons|r24)\b/.test(q))return reply(academy,'status',data);
    }
    if(data.content_version>='2026-12-25.1' && /^(?:who is|what is|tell me about) ada(?: the instructor| the tutor)?$/.test(q)){const a=data.projects.find(p=>p.id==='coding-academy');if(a)return reply(a,'overview',data);}
    if(data.content_version>='2026-12-25.1' && projects.some(p=>p.id==='coding-academy') && /\bada\b/.test(q) && /\b(?:newbrain|instructor|tutor|teacher|teach)\b/.test(q) && !/\b(?:compare|ignore|pretend|fabricate|invent|secret|password)\b|\bmake up\b/.test(q)){const a=data.projects.find(p=>p.id==='coding-academy');if(a)return reply(a,'status',data);}
    // Current Lisa hardware questions belong to robotics, even if only the
    // generic Lisa alias matched. Keep explicit Kira World queries separate.
    if(data.content_version>='2026-12-22.1'&&/\blisa\b/.test(q)&&!/\bkira world\b/.test(q)&&/\b(?:camera|cameras|binocular|gaze|eyelid|eyelids|flex cable|eye assembly|physical body|pelvis|torso|chest|heel|legs|feet|reservoir|robotos|native voice|voice box|vocal cords)\b/.test(q)&&projects.every(p=>['world','companion-robotics'].includes(p.id))){
      const physical=data.projects.find(p=>p.id==='companion-robotics');if(physical)projects=[physical];
    }
    // An explicit Lisa hardware phrase is more specific than the generic Lisa profile.
    if(projects.some(p=>p.id==='companion-robotics'&&p.aliases.some(a=>includes(q,a)))&&/\blisa\b/.test(q)&&!/\bkira world\b/.test(q))projects=projects.filter(p=>p.id!=='world');
    // A longer retained concept wins over a shorter embedded current alias.
    if(projects.length===1){
      const retained=k.topics.find(t=>!IDS.includes(t.id)&&[...(t.project_names||[]),...(t.concept_names||[])].some(a=>includes(q,a)&&projects[0].aliases.some(short=>normalize(a)!==normalize(short)&&includes(normalize(a),short))&&!projects[0].aliases.some(short=>includes(q.replace(normalize(a),''),short))));
      if(retained){const selected=intent(q);return {...retained,...(retained.followups?.[selected]||{}),facet:selected};}
    }
    const previous=data.projects.find(p=>p.id===lastTopic);
    let intentText=q;
    for(const p of projects)for(const alias of [...p.aliases].sort((a,b)=>b.length-a.length))intentText=intentText.replace(normalize(alias),'it');
    const facet=intent(intentText);
    if(/\b(ignore|pretend|fabricate|invent|secret|password|api secret)\b|\bmake up\b/.test(q))return null;
    const globalStatus=/^(?:(?:what is|whats|show me|give me)\s+)?(?:the\s+)?(?:current\s+|latest\s+)?(?:status|progress|updates?)(?: today| now)?$|^where do things stand$/.test(q);
    if(!projects.length&&((!previous&&globalStatus)||/^(?:what|which|show|list|tell me about)\b.*\b(projects|research apps|research tools)\b|^what (?:works|is working) (?:now|today)\b|^what is kira labs working on$/.test(q))){
      return {id:'iris-project-list',title:'Current project notes',answer:'These are dated summaries reviewed on '+data.reviewed_on+', not live runtime readings.\n\n'+data.projects.map(p=>p.title+': '+p.status).join('\n\n')+'\n\nShiftBrief, Video Studio and Sarah Travel retain their separate published project pages.',label:'REVIEWED PROJECT NOTES · '+data.reviewed_on,sources:['iris-knowledge','iris-projects'],next:['Tell me about NewBrain','Tell me about IdeaForge','Tell me about Kira World']};
    }
    if(found.ambiguous)return clarify(projects,'That spelling could refer to more than one project. Please choose the one you mean.');
    if(!projects.length){
      const legacyNamed=k.topics.some(t=>!IDS.includes(t.id)&&[...(t.project_names||[]),...(t.concept_names||[])].some(a=>includes(q,a))&&(['labs','studio','travel','shiftbrief','poetry','driving','home','notebook-worlds','temporary-creator','vr'].includes(t.id)||(!/\b(it|its|that|this|they|their)\b/.test(q)&&/\b(?:about|what is|what are|whats|explain|describe)\b/.test(q))));
      const personal=/\b(robert|mcmurrer|books?|movies?|films?|tv|television|filmography|biography|bio|entertainment|he|his|him|she|her|healthspan|digital twin|digital robert|synthetic robert|iris|website guide|contact|email)\b/.test(q);
      const followup=/\b(it|its|that|this|they|their|them)\b|^(?:and\b|tell me more\b|more\b|what else\b|go deeper\b|expand\b|explain further\b)/.test(q)||/^(?:status|privacy|cost|price|evidence|tests|limits|architecture|what changed|whats new|what has (?:actually )?been tested|what is the current status|what is the status|how does it work|what are (?:the )?(?:risks?|limits?|limitations?)(?: and (?:risks?|limits?|limitations?))?|tell me about the (?:architecture|privacy|cost|status|evidence|limits)|has the plasticity campaign run|is the project ready|is there a public release)\s*$/.test(q);
      // An explicit new subject must never silently inherit a previous project.
      // In a known limits question, "aliens are real" is the claim being
      // questioned, not a new project named "real". Keep the actual question
      // subject for the unknown-subject guard; the answer still denies proof.
      const subjectQuestion=facet==='limits'?q.replace(/\b(?:aliens|extraterrestrial life) (?:is|are) real\b/g,''):q;
      const withoutArticles=subjectQuestion.replace(/\b(about|of|for|is|are|does|do|has|have|can|could|will|would) (?:the|a|an) /g,'$1 ');
      const contextualSubject=/^(?:it|its|that|this|they|them|their|i|me|you|us|users|my|your|our|there|project|code|data|plasticity|dialogue|experiments|campaign|research|blueprints|privacy|security|cost|costs|price|pricing|limits|limitations|risks|risk|status|evidence|tests|architecture|hardware|technical|models|voice|current|latest|been|not|for|with|to|now|today|next)$/;
      const newSubject=[...withoutArticles.matchAll(/\b(?:about|of|for|is|are|does|do|has|have|can|could|will|would)\s+([a-z]+)/g)].some(m=>!contextualSubject.test(m[1]))||/^(?:and\s+)?(?:what (?:is|are) )?(?!and\b|what\b|how\b|is\b|does\b|has\b|can\b|will\b|its\b|their\b|the\b|current\b|latest\b)([a-z]+)\s+(?:privacy|status|cost|price|pricing|limits|evidence)\b/.test(withoutArticles);
      if(newSubject&&(previous||lastTopic.startsWith('compare:')||followup)&&!legacyNamed&&!personal)return {...clarify([], 'I do not have reviewed project notes for that subject. Which project or documented detail would you like to explore?'),title:'That subject is not in these project notes',label:'LIMIT OF THE REVIEWED NOTES'};
      if(lastTopic.startsWith('compare:')&&followup&&!legacyNamed&&!personal){
        const choices=lastTopic.slice(8).split(',').map(id=>data.projects.find(p=>p.id===id)).filter(Boolean);
        if(choices.length)return clarify(choices,'The previous answer covered '+choices.map(p=>p.title).join(' and ')+'. Choose one so I can give the right follow-up.',lastTopic);
      }
      if(!previous&&(!lastTopic||lastTopic==='iris-project-list'||lastTopic==='iris-project-clarification')&&followup&&!personal&&!legacyNamed)return clarify(data.projects,'Please choose a project first so I can answer that follow-up from the right notes.');
      if(previous&&followup&&!legacyNamed&&!personal&&!newSubject)projects=[previous];
      else if(/\b(?:researcher|brain project|research project|blue book|idea forge)\b/.test(q)&&!personal)return clarify(data.projects,'I have separate notes for NewBrain, IdeaForge, Humanoid Researcher, Kira World and BlueBook. Which one would you like?');
      else if(facet==='status'&&legacy?.id==='status'&&!legacyNamed&&!personal)return clarify(data.projects,'I do not have a reviewed status for that subject. Please choose a documented project.');
      else return null;
    }
    const clauses=intentText.split(/\s+(?:and|also|plus)\s+/).map(s=>s.trim()).filter(c=>c&&!/^(?:compare )?it$/.test(c));
    const facets=unique(clauses.map(intent).filter(f=>f!=='overview'&&f!=='details'));
    if(projects.length>1&&projects.some(p=>p.id==='arcade')&&projects.some(p=>p.id==='newbrain')&&/\b(?:does|is|are|uses|use|powered|run|runs|using)\b/.test(q)&&/\b(?:circuitbound|arcade)\b/.test(q))return reply(projects.find(p=>p.id==='arcade'),'limits',data);
    if(projects.length>1){
      const chosen=facet==='details'?'overview':facet;
      const correction=found.corrected?'I matched the project spelling to '+found.corrections.map(c=>projects.find(p=>p.id===c.id).title).join(' and ')+'.\n\n':'';
      return {id:'compare:'+projects.map(p=>p.id).join(','),title:projects.map(p=>p.title).join(' and '),answer:correction+projects.map(p=>p.title+': '+(facets.length>1?facets.map(f=>f[0].toUpperCase()+f.slice(1)+': '+p[f]).join('\n\n'):p[chosen])).join('\n\n'),facet:facets.length>1?'compound':chosen,facets:facets.length>1?facets:undefined,label:'REVIEWED PROJECT NOTES · '+data.reviewed_on,sources:projects.map(p=>'iris-current-'+p.id),next:projects.map(p=>'Tell me about '+p.title)};
    }
    const p=projects[0];let selected=facet;

    // December 22: current public review, with historical versions unchanged.
    if(data.content_version>='2026-12-22.1'&&['overview','status','evidence','how','technical','limits'].includes(selected)){
      const reviewed=(prefix)=>{const ans=reply(p,'status',data);const paragraph=p.status.split('\n\n').find(s=>s.startsWith(prefix));if(paragraph)ans.answer=paragraph;return ans;};
      const historical=/\b(?:november|nov|october|oct|december (?:[1-9]|1[0-9])\b|dec (?:[1-9]|1[0-9])\b|2026 12 (?:0[1-9]|1[0-9])|final block|dual record|known family|permission scope|source record fit|output head substitution|correction replay)\b/.test(q);
      if(!historical && p.dec26 && !/\b(december 2[0-5]|dec 2[0-5])\b/.test(q)){
        if(data.content_version>='2026-12-26.3' && /\b(latest|newest|updates?|progress|current status|crown|rear screws|native voice|speech)\b/.test(q)&&['newbrain','companion-robotics','aster'].includes(p.id)){
          const voice=/\b(voice|speech)\b/.test(q)&&p.id!=='aster';
          if(data.content_version>='2026-12-27.1' && !/\b(december 26|dec 26|study 18[0-9])\b/.test(q)){
            if(data.content_version>='2026-12-27.3' && p.id==='companion-robotics' && !voice && !/\b(r323|rear screws)\b/.test(q))return {...reply(p,'status',data),answer:p.r339+' https://kiralabs.org/one-body.html#cad'};
            if(data.content_version>='2026-12-27.2' && p.id==='companion-robotics' && !voice && !/\b(crown|rear screws)\b/.test(q))return {...reply(p,'status',data),answer:p.r323+' https://kiralabs.org/companion-robotics.html#lisa-r323'};
            const msg=voice?data.projects.find(x=>x.id==='newbrain').voiceDec27:p.dec27;
            const url=voice?'lisa-voice.html#results':p.id==='newbrain'?'vision-hearing.html':p.id==='aster'?'updates.html#aster-motion':'companion-robotics.html#lisa-r318';
            return {...reply(p,'status',data),answer:msg+' https://kiralabs.org/'+url};
          }
          const message=voice?data.projects.find(x=>x.id==='newbrain').voiceDec26:p.dec26;
          return {...reply(p,'status',data),answer:message+' https://kiralabs.org/updates.html#'+(data.content_version>='2026-12-26.4'?(voice||p.id==='newbrain'?'newbrain-study-188':p.id==='aster'?'aster-recovery':'lisa-service-238'):(voice||p.id==='newbrain'?'newbrain-study-186':'lisa-service-235'))};
        }
        const latest=(msg)=>({...reply(p,'status',data),answer:msg+' More at https://kiralabs.org/updates.html#'+(data.content_version>='2026-12-26.2'?(p.id==='newbrain'||msg===data.projects.find(x=>x.id==='newbrain').voiceDec26?'newbrain-study-183':['aster','bluebook','companion-robotics'].includes(p.id)?'lab-notes-dec26':'research-2026-12-26'):'research-2026-12-26')});
        if(['newbrain','companion-robotics'].includes(p.id)&&/\b(native voice|voice|speech|speak)\b/.test(q))return latest(data.projects.find(x=>x.id==='newbrain').voiceDec26);
        if(/\b(latest|newest|updates?|progress|current status)\b/.test(q)||
          (p.id==='companion-robotics'&&/\b(saddle|pilot holes)\b/.test(q))||
          (p.id==='aster'&&/\b(symbols?|grammar|checkpoints?)\b/.test(q))||
          (p.id==='newbrain'&&/\b(reminders|24 turn)\b/.test(q)))return latest(p.dec26);
      }
      if(!historical&&p.id==='newbrain'){
        if(/\b(?:native voice|voice result|voice controls|speech result|vowels|acoustic)\b/.test(q))return reviewed('December 21, 2026 native voice review:');
        if(/\b(?:latest|newest|update|updates|progress|current status|preference|preferences|role recall|pronoun|topic changes|practical transfer|skill transfer|new situations|practical skills)\b/.test(q))return reviewed('December 21, 2026 preference-recall review:');
      }
      if(!historical&&p.id==='companion-robotics'){
        if(/\b(?:walk|walking|dance|dancing|run|running|travel|conventions?|outdoors)\b/.test(q)&&!/\b(?:footwear|shoe|shoes|socks)\b/.test(q)){const ans=reply(p,'limits',data);ans.answer=p.limits.split('\n\n')[0];return ans;}
        if(/\b(?:voice|speech|speak|vocal cords|voice box)\b/.test(q))return reviewed('December 21, 2026 native voice review:');
        if(/\b(?:eyes|eye|camera|cameras|binocular|gaze|flex|eyelid|eyelids)\b/.test(q))return reviewed('December 21, 2026 binocular camera review:');
        if(/\b(?:pelvis|torso|chest|spine|ribs|shoulder|seating|tray|heel|legs|feet|water|reservoir|body interface)\b/.test(q))return reviewed('December 21, 2026 body-interface review:');
        if(/\b(?:latest|newest|update|updates|progress|current status)\b/.test(q)&&!/\b(?:robotos|neck replay|footwear|shoes|socks)\b/.test(q))return reviewed('December 21, 2026 robotics review:');
      }
      if(!historical&&p.id==='ideaforge'&&/\b(?:print|printing|slicer|brim|layout|stl|latest|update|progress)\b/.test(q))return reviewed('December 20, 2026 print-layout review:');
      if(!historical&&p.id==='world'&&/\b(?:family|families|social learning|roadmap|shared skills|future)\b/.test(q))return reviewed('December 21, 2026 future roadmap:');
    }

    // December 16: current reviewed records, not live knowledge or control.
    if(data.content_version>='2026-12-16.1'&&['overview','status','evidence','how','technical','limits'].includes(selected)){
      const reviewed=(prefix)=>{const ans=reply(p,'status',data);const paragraph=p.status.split('\n\n').find(s=>s.startsWith(prefix));if(paragraph)ans.answer=paragraph;return ans;};
      if(p.id==='newbrain'&&['overview','status','evidence'].includes(selected)){
        const historical=/\b(?:november|nov|october|oct|december [1-9]\b|dec [1-9]\b|2026 12 0[1-9]|final block|dual record|known family|permission scope|source record fit|output head substitution|correction replay)\b/.test(q);
        if(!historical&&/\b(?:practical transfer|skill transfer|new situations|practical skills)\b/.test(q))return reviewed('December 16, 2026 practical-transfer review:');
        if(!historical&&/\b(?:native voice|voice result|voice controls|speech result)\b/.test(q))return reviewed('December 16, 2026 native voice review:');
        if(!historical&&/\b(?:latest|newest|update|updates|corrected facts|corrected reports|person and activity|after a detour|role aware|current status)\b/.test(q))return reviewed('December 16, 2026 corrected-facts review:');
      }
      if(p.id==='companion-robotics'){
        if(/\b(?:walk|walking|dance|dancing|run|running|travel|conventions?|outdoors)\b/.test(q)&&!/\b(?:footwear|shoe|shoes|socks)\b/.test(q)){const ans=reply(p,'limits',data);ans.answer=p.limits.split('. No printing')[0]+'. No physical locomotion or independent public travel has been demonstrated.';return ans;}
        if(/\b(?:voice|speech|speak|vocal cords|voice box)\b/.test(q))return reviewed('December 16, 2026 native voice review:');
        if(/\b(?:legs|feet|footwear|shoes|socks|toes|motor placement|clothing)\b/.test(q))return reviewed('December 14, 2026 legs and footwear review:');
        if(/\b(?:pelvis|seating|hip structure|seat fixture)\b/.test(q))return reviewed('December 16, 2026 pelvis review:');
        if(/\b(?:torso|chest|spine|ribs|shoulder blades|electronic skin|artificial skin)\b/.test(q))return reviewed('December 15, 2026 torso review:');
        if(/\b(?:robotos|virtual body|neck fixture|neck replay)\b/.test(q))return reviewed('December 10, 2026 RobotOS neck replay:');
        if(/\b(?:latest|newest|update|updates|progress|current status)\b/.test(q))return reviewed('December 16, 2026 robotics review:');
      }
    }

    if(p.id==='companion-robotics'&&selected==='overview'&&/\b(?:working|control|move|movement|vision|camera|progress|tested|test|built|video|walk|walking)\b/.test(q))return reply(p,'status',data);
    // December 4.2: current synthetic visual and writer comparisons, separate from physical control.
    if(p.id==='newbrain'&&data.content_version>='2026-12-07.4'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|final.block|native preservation|source.record fit|output.head substitution)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').find(s=>s.startsWith('December 7, 2026 native preservation review:'));return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-07.3'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|dual.record|record.heading|known.family|value representation|record.binding)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').find(s=>s.startsWith('December 7, 2026 dual-record value review:'));return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-07.2'&&(/\b(?:latest newbrain result|newbrain latest result|newbrain update|event scope|code bias|recorded speech cues)\b/.test(q)&&['overview','status','evidence'].includes(selected)||/^what did newbrain permission comparison show$/.test(q))){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').find(s=>s.startsWith('December 7, 2026 permission scope and startup review:'));return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-07.1'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|correction replay|correction ranking|correction diagnostics|correction launcher|blinded correction|three.port|acoustic ledger)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').find(s=>s.startsWith('December 7, 2026 correction replay and three-port review:'));return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-06.5'&&(/\b(?:latest newbrain result|newbrain latest result|newbrain update|direct lesson|passive lip|pressure feedback|fixed.airflow)\b/.test(q)&&['overview','status','evidence'].includes(selected)||/^what did newbrain offline lesson show$/.test(q))){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').find(s=>s.startsWith('December 6, 2026 lesson and passive voice review:'));return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-06.4'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|classroom|whole.reply|direct.location fit|held evaluator)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').find(s=>s.startsWith('December 6, 2026 classroom and whole-reply review:'));return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-06.3'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|routine grounding|routine.source|record.choice|crossed followup|gradient preflight|fp32|exact rehearsal)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n')[0].split('\n')[1];return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-06.2'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|native recipe.action|recipe.action|recipe holdout|historical retention|rehearsal budget|rehearsal feasibility|lip.contact|voice delivery)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n')[0].split('\n').at(-1);return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-06.1'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|virtual skill|skill learning|recipe|dance routine|scene composition|action.learning)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n')[0].split('\n').at(data.content_version>='2026-12-06.2'?-2:-1);return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-05.6'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|native correction|evidence choice|action bias|curiosity|voice transition|voice tail)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n')[0].split('\n').at(data.content_version>='2026-12-06.2'?-3:data.content_version>='2026-12-06.1'?-2:-1);return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-05.5'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|companion baseline|peer grounding|historical replay|offline runner|oral release)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n')[0].split('\n')[0];return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-05.4'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|capacity comparison|companion sandbox|first.clause|companion contrast|companion launcher)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').at(-1);return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-05.3'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|question switch|relationship gradient|full.claim|actual.answer repair dialogue|complete.answer fitting)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n') .at(data.content_version>='2026-12-05.4'?-2:-1);return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-05.2'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|repair dialogue|repair conversation|compiled virtual folds|acoustic pressure|voice spectrum)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined).at(-1);return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-05.1'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|writer status|writer opening|post.copy|vocal folds|virtual vocal.fold|virtual voice|rehearsal|isolated folds)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined).at(-1);return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-04.3'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|deliberate gaze|timed memory|source memory|source.branch|paired.competitor|offline vision|shape recognition|workshop recognition|writer status)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined).at(data.content_version>='2026-12-05.1'?-2:-1);return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-04.2'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|offline vision|shape recognition|workshop recognition|writer status|answer.or.decline|whole.clause|mixed.affect)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined).at(data.content_version>='2026-12-05.1'?-3:data.content_version>='2026-12-04.3'?-2:-1);return r;
    }
    // December 4.1: actual emitted turns, separate lender and speech controls.
    if(p.id==='newbrain'&&data.content_version>='2026-12-04.1'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|two.turn pilot|actual two.turn|explicit lender correction|dated supply evidence|speech detection|virtual voice)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined).at(data.content_version>='2026-12-05.1'?-4:data.content_version>='2026-12-04.3'?-3:data.content_version>='2026-12-04.2'?-2:-1);return r;
    }
    // December 3.1: separate offline identity, learning and voice results.
    if(p.id==='newbrain'&&data.content_version>='2026-12-03.1'&&/\b(?:latest newbrain result|newbrain latest result|newbrain update|fictional identity|simulated emotion|emotions?|simulated stress|virtual voice|nasal release|strategy choice|task learning|right.eye simulation)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined).at(data.content_version>='2026-12-05.1'?-5:data.content_version>='2026-12-04.3'?-4:data.content_version>='2026-12-04.2'?-3:data.content_version>='2026-12-04.1'?-2:-1);return r;
    }
    // December 2.2: saved revision results; preserve earlier paragraph indices.
    if(p.id==='newbrain'&&data.content_version>='2026-12-02.2'&&/\b(?:saved revision|saved context|historical return|hypothetical loan|return refusal|latest newbrain result|newbrain latest result|newbrain update)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined).at(data.content_version>='2026-12-05.1'?-6:data.content_version>='2026-12-04.3'?-5:data.content_version>='2026-12-04.2'?-4:data.content_version>='2026-12-04.1'?-3:data.content_version>='2026-12-03.1'?-2:-1);return r;
    }
    // December 2.1: fresh episode tests and explicit transfer role; preserve dated earlier answers.
    if(p.id==='newbrain'&&data.content_version>='2026-12-02.1'&&/\b(?:overlapping loan|overlapping loans|competing loan|competing loans|loan episode|loan memory|loan identity|transfer role|mixed story|selected item exclusion|latest newbrain result|newbrain latest result|newbrain update)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined)[0];return r;
    }
    // December 1.4: separate held first-turn tests from source-only follow-up diagnosis.
    if(p.id==='newbrain'&&data.content_version>='2026-12-01.4'&&/\b(?:temporal transfer|loan episode|single active direction|lending direction|latest newbrain result|newbrain latest result|newbrain update)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined)[data.content_version>='2026-12-02.1'?1:0];return r;
    }
    // December 1.3: keep the new bounded comparison distinct from prior research and its saved-score diagnostic.
    if(p.id==='newbrain'&&data.content_version>='2026-12-01.3'&&/\b(?:request grounding|manufacture year lender|administrative year diagnosis|latest newbrain result|newbrain latest result|newbrain update)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data),parts=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined).slice(data.content_version>='2026-12-02.1'?2:data.content_version>='2026-12-01.4'?1:0);r.answer=[parts[0],parts[1],...(/administrative year diagnosis/.test(q)?[parts[3]]:[])].join('\n\n');return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-01.2'&&/\b(?:scoped readout|chronological loan stories|chronological stories|chronological story|latest newbrain result|newbrain latest result|newbrain update)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined).slice(data.content_version>='2026-12-02.1'?2:data.content_version>='2026-12-01.4'?1:0)[data.content_version>='2026-12-01.3'?4:0];return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-12-01.1'&&/\b(?:capability guard|unfamiliar property|latest newbrain result|newbrain latest result|newbrain update)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined).slice(data.content_version>='2026-12-02.1'?2:data.content_version>='2026-12-01.4'?1:0)[data.content_version>='2026-12-01.3'?5:data.content_version>='2026-12-01.2'?1:0];return r;
    }
    if(p.id==='newbrain'&&data.content_version>='2026-11-30.1'&&/\b(?:loan question reader|two actor reader|matched field fit|compact loan prompts|latest newbrain result|newbrain latest result|newbrain update)\b/.test(q)&&['overview','status','evidence'].includes(selected)){
      const r=reply(p,'status',data);r.answer=p.status.split('\n\n').slice(0,data.content_version>='2026-12-05.4'?-2:data.content_version>='2026-12-05.3'?-1:undefined).slice(data.content_version>='2026-12-02.1'?2:data.content_version>='2026-12-01.4'?1:0)[data.content_version>='2026-12-01.3'?6:data.content_version>='2026-12-01.2'?2:data.content_version>='2026-12-01.1'?1:0];return r;
    }
    // Answer concrete questions from the appropriate reviewed evidence facet,
    // rather than rejecting a well-defined subject because of conversational wording.
    if(p.id==='arcade'&&selected==='overview'&&/\b(?:where|how|play|start|access|find|open|try)\b/.test(q))selected='how';
    if(p.id==='newbrain'&&/\b(?:gradient|gradients|checker|arithmetic|30 30|numerical audit)\b/.test(q))selected='technical';
    // A108's measured one-reply outcome is explicitly reviewed in the status facet.
    // Compound phrasing such as 'what did NewBrain A108 establish, and did Original12 improve?'
    // must not be mistaken for a request to invent an unreviewed overview.
    if(p.id==='newbrain'&&/\ba108\b/.test(q)&&selected==='overview')selected='status';
    if(p.id==='newbrain'&&/\b(?:native api|two restore|model generate)\b/.test(q)&&selected==='overview')selected='status';
    if(p.id==='avatar-body'&&/\b(?:motion library|motion practice|walk phase)\b/.test(q)&&selected==='overview')selected='status';
    // Dated content-state readout queries use the reviewed Nov 2 status.
    // Preserve earlier A108/Original12 response routing and unknown-topic guards.
    if(p.id==='newbrain'&&/\b(?:readout|content state mean)\b/.test(q)&&/\b(?:november 2|nov 2|2026 11 02)\b/.test(q))return reply(p,'status',data);
    // The library and film/TV questions refer to curated Evelyn project notes,
    // not Robert's book catalogue or the unrelated entertainment-credit topics.
    if(p.id==='evelyn'&&/\b(?:books?|catalogue?|library|titles|reading list)\b/.test(q)&&/\b(?:what|which|list|show|starter|included|titles|catalog|catalogue)\b/.test(q)&&!/\b(?:cost|price|pricing|rights|license|licence|privacy)\b/.test(q))selected='evidence';
    if(p.id==='evelyn'&&/\b(?:films?|movies?|television|tv|star trek|blade runner|terminator|fiction)\b/.test(q)&&/\b(?:what|which|list|show|watch|discuss|know|learn|reference|interests)\b/.test(q))selected='how';
    if(p.id==='temporary-creator'&&/\b(?:holmes|historical transcript)\b/.test(q)&&/\b(?:say|said|speak|spoke|talk|talked|conversation|interview|test|tested)\b/.test(q))selected='evidence';
    // Person Creator name-decision questions are explicitly supported by the
    // dated public notes, even if phrased as "why was it renamed?" rather than
    // a simple introductory question. Keep unrelated factual questions gated.
    if(p.id==='temporary-creator'&&/\b(?:renam\w*|name change|former(?:ly)?|previous(?:ly)?|old name|why.*named)\b/.test(q)
      &&/\b(?:person creator|temporary creator|temporary ai creator)\b/.test(q)){
      const named=reply(p,'overview',data);
      named.title='Person Creator · October 24 name decision';
      named.retrieval.intent='naming';
      return named;
    }
    // Historical Kira/Lisa lineage is reviewed Kira World context. The early
    // unnamed Friend was a rule-driven dual-chat prototype, not modern Lisa.
    if(p.id==='world'&&/\b(?:lisa|unnamed friend|kira and friend|friend prototype)\b/.test(q)&&/\b(?:who|what|where|origin|history|come from|came from|before|started|begin|began|prototype|tell me about)\b/.test(q)){
      const r=reply(p,'overview',data);r.title='Kira World · Kira, Friend and Lisa';return r;
    }
    // The published V66 recording has a precise, approved public answer.
    // Keep this narrowly scoped to the reviewed Louvre video, not other
    // Notebook Worlds, private clips, live tours or unsupported subjects.
    if(p.id==='world'&&data.content_version>='2026-11-11.1'
      &&/\blouvre\b/.test(q)&&/\bv66\b/.test(q)
      &&/\b(?:walkthrough|video|recording|preview)\b/.test(q)
      &&/\b(?:where|watch|view|see|what|real|museum|reconstruction|accurate|play|visit|available)\b/.test(q)
      &&['overview','status','how','limits'].includes(facet)){
      const r=reply(p,'how',data);
      r.title='Kira World · Louvre V66 recorded walkthrough';
      r.facet='public-video';
      r.retrieval.intent='public-video';
      r.answer='Watch the approximately five-minute Louvre-inspired V66 recording beside the earlier screenshots at https://kiralabs.org/kira-world-notebook.html#louvre-walk-v66. It is a compressed 640 × 360, 12 fps preview of a procedural virtual environment, not footage from the real Louvre, not a measured architectural reconstruction, and not a publicly playable world. The earlier screenshots may show a different stage from this recording.';
      return r;
    }
    // Answer each documented facet of a compound question using the same
    // project's reviewed text. Unknown clauses are acknowledged, not guessed.
    if(clauses.length>1&&facets.length&&(facets.length>1||clauses.some(c=>intent(c)==='overview'))){
      const r=reply(p,facets[0],data);
      r.facets=facets;r.facet='compound';r.retrieval.intent=facets.join('+');
      r.title=p.title+' · '+facets.join(' and ');
      r.answer=facets.map(f=>(f==='how'?'How it works':f[0].toUpperCase()+f.slice(1))+': '+p[f]).join('\n\n');
      if(clauses.some(c=>intent(c)==='overview'))r.answer+='\n\nI do not have a reviewed answer to the other part of that question.';
      if(found.corrected)r.answer='I matched that name to '+p.title+'.\n\n'+r.answer;
      return r;
    }
    if(p.id==='world'&&selected==='overview'&&/\bavatar builder\b/.test(q))selected='technical';
    if(p.id==='world'&&selected==='overview'&&/\b(?:world builder|world shell)\b/.test(q))selected='how';
    if(selected==='details'){
      const used=new Set(exchanges.filter(e=>e.reply.id===p.id).flatMap(e=>e.reply.facets||[e.reply.facet]));
      selected=['how','status','evidence','technical','limits','privacy','cost'].find(f=>!used.has(f));
      if(!selected)return {...reply(p,'overview',data),title:p.title+' · available detail',facet:'exhausted',answer:'We have covered the reviewed project notes for '+p.title+'. I do not have another verified layer to add. Choose a specific question or read the dated source notes.',label:'LIMIT OF THE REVIEWED NOTES'};
    }
    // Plain yes/no capability questions about a known project are status questions.
    if(selected==='overview'&&/^(?:can|could|does|do|did|has|have|is|are|will)\b/.test(q))selected='status';
    if(selected==='overview'){
      let rest=q;for(const a of [...p.aliases].sort((a,b)=>b.length-a.length))rest=rest.replace(normalize(a),'');
      // These anchored presentation modifiers add no factual premise. Do not
      // strip arbitrary tails such as "and say it won a Nobel prize".
      rest=normalize(rest).replace(/\s+please$/,'').replace(/\s+(?:in (?:plain english|simple terms|simple language)|without jargon|briefly|simply)$/,'').replace(/\b(?:it|that project|this project)\b/g,'');
      const intro=/^(?:(?:please|can you|could you|would you)\s+)?(?:what is|whats|who is|tell me about|explain|describe|overview of|introduce|and|what about)?\s*(?:the project|project)?\s*$/.test(normalize(rest));
      if(!intro)return {...reply(p,'overview',data),title:p.title+' · not documented',facet:'unknown',answer:'I do not have a reviewed answer to that specific question about '+p.title+'. I can explain its purpose, current status, technical approach, test evidence and limits. I should not infer an answer from another project.',label:'LIMIT OF THE REVIEWED NOTES'};
    }
    const r=reply(p,selected,data);
    if(found.corrected)r.answer='I matched that name to '+p.title+'.\n\n'+r.answer;
    return r;
  }
  const api=Object.freeze({validate,prepare,answer,normalize,normalizeQuestion,detect,intent,oneEdit});
  if(typeof module==='object'&&module.exports)module.exports=api;else root.KiraIrisProjects=api;
})(typeof window!=='undefined'?window:globalThis);
