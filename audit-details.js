(function () {
  const PROD_APP_ORIGIN = 'https://happio-v2-main.vercel.app';

  const MX_T1_FIELDS = {
    interaction_protocols: {
      valueKey: 'Interaction_Protocols',
      commentKey: 'Comments_Interaction_Protocols',
      group: 'Customer'
    },
    understanding: {
      valueKey: 'Correctly_Diagnose',
      commentKey: 'Comments_Correctly_Diagnose',
      group: 'Customer'
    },
    responsiveness: {
      valueKey: 'Responsiveness',
      commentKey: 'Comments_Responsiveness',
      group: 'Customer'
    },
    effectiveness: {
      valueKey: 'Effectiveness',
      commentKey: 'Comments_Effectiveness',
      group: 'Customer'
    },
    soft_skills: {
      valueKey: 'Soft_Skills',
      commentKey: 'Comments_Soft_Skills',
      group: 'Customer'
    },
    language: {
      valueKey: 'Language',
      commentKey: 'Comments_Language',
      group: 'Customer'
    },
    fcr: {
      valueKey: 'FCR',
      commentKey: 'Comments_FCR',
      group: 'Customer'
    },
    product_awareness: {
      valueKey: 'Product_Awareness',
      commentKey: 'Comments_Product_Awareness',
      group: 'Customer'
    },
    brand_representation_ownership: {
      valueKey: 'Brand_Representation_Ownership',
      commentKey: 'comm_Brand_Representation_Ownership',
      group: 'Customer',
      aliases: ['Brand Representation Ownership', 'Brand Representation & Ownership'],
      extraValueKeys: ['ownership'],
      extraCommentKeys: ['Comments_Ownership']
    },
    process_awareness: {
      valueKey: 'Process_Awareness',
      commentKey: 'Comments_Process_Awareness',
      group: 'Process'
    },
    verification: {
      valueKey: 'Verification',
      commentKey: 'Comments_Verification',
      group: 'Process'
    },
    documentation: {
      valueKey: 'Documentation',
      commentKey: 'Comments_Documentation',
      group: 'Process',
      extraValueKeys: ['documentations']
    },
    crm_updates: {
      valueKey: 'CRM_Updates',
      commentKey: 'Comments_CRM_Updates',
      group: 'Process',
      extraValueKeys: ['crm_update']
    },
    workflow: {
      valueKey: 'Workflow',
      commentKey: 'Comments_Workflow',
      group: 'Process'
    }
  };

  const SMS_FALLBACK_ATTRIBUTES = [
    { ID: 1, Subcategory: 'Personalized Customer Engagement', Score: 10, Criteria: 'Tailors responses to customer context, needs, and history.' },
    { ID: 2, Subcategory: 'Clear and Concise Communication', Score: 10, Criteria: 'Provides straightforward, easy-to-follow information without ambiguity.' },
    { ID: 3, Subcategory: 'Professionalism and Interpersonal Skills', Score: 15, Criteria: 'Maintains respectful tone, empathy, and positive attitude throughout.' },
    { ID: 4, Subcategory: 'Language Precision and Accuracy', Score: 10, Criteria: 'Uses grammatically correct, precise language with no errors.' },
    { ID: 5, Subcategory: 'Product Expertise and Tempo Representation', Score: 25, Criteria: 'Demonstrates deep product knowledge and accurate brand representation.' },
    { ID: 6, Subcategory: 'Workflow Compliance', Score: 10, Criteria: 'Follows required steps and internal processes consistently.' },
    { ID: 7, Subcategory: 'CRM Utilization and Accurate Documentation', Score: 10, Criteria: 'Updates CRM with accurate, complete records and context.' },
    { ID: 8, Subcategory: 'Effective Sales Promotion and Customer Persuasion', Score: 10, Criteria: 'Positions offers persuasively and appropriately to the customer.' }
  ];

  const PS_ATTR_MAP = [
    { label: 'Introduction', valueKey: 'introduction', commentKey: 'com_introduction', group: 'Video Call Etiquette' },
    { label: 'Professionalism', valueKey: 'professionalism', commentKey: 'com_professionalism', group: 'Video Call Etiquette' },
    { label: 'Closure', valueKey: 'closure', commentKey: 'com_closure', group: 'Video Call Etiquette' },
    { label: 'Active Listening', valueKey: 'active_listening', commentKey: 'com_active_listening', group: 'Soft Skills' },
    { label: 'Empathy & Positive Attitude', valueKey: 'empathy_positive_attitude', commentKey: 'com_empathy_&_positive_attitude', group: 'Soft Skills' },
    { label: 'Friendly and Engaging', valueKey: 'friendly_and_engaging', commentKey: 'com_friendly_and_engaging', group: 'Soft Skills' },
    { label: 'Language Skills', valueKey: 'language_skills', commentKey: 'com_language_skills', group: 'Language & Explanation' },
    { label: 'Explanation', valueKey: 'explanation', commentKey: 'com_explanation', group: 'Language & Explanation' },
    { label: 'Product Awareness', valueKey: 'product_awareness', commentKey: 'com_product_awareness', group: 'Product & Process' },
    { label: 'Process Awareness', valueKey: 'process_awareness', commentKey: 'com_process_awareness', group: 'Product & Process' },
    { label: 'Ownership', valueKey: 'ownership', commentKey: 'com_ownership', group: 'Product & Process' },
    { label: 'Brand Representation', valueKey: 'brand_representation', commentKey: 'com_brand_representation', group: 'Brand Representation' },
    { label: 'CRM Updates', valueKey: 'crm_updates', commentKey: 'com_crm_updates', group: 'Documentation & Workflow' },
    { label: 'Documentation', valueKey: 'documentation', commentKey: 'com_documentation', group: 'Documentation & Workflow' },
    { label: 'Workflow', valueKey: 'workflow', commentKey: 'com_workflow', group: 'Documentation & Workflow' }
  ];

  const SALES_RET_DB_MAPPING = {
    'Interaction Protocols': 'interaction_protocols',
    'Understanding': 'understanding',
    'Effectiveness & FCR': 'effectiveness_&_FCR',
    'Engagement & Langauge': 'engagement_&_Langauge',
    'Engagement & Language': 'engagement_&_Langauge',
    'Retention Skills/Sales Skills': 'retention_skills',
    'Retention / Sales Skills': 'retention_skills',
    'Offering Alternatives/Options': 'offering_alternatives',
    'Offering Alternatives / Options': 'offering_alternatives',
    'Product Awareness': 'product_awareness',
    'Process Awareness': 'process_awareness',
    'Tempo Values': 'tempo_values',
    'Verification': 'verfication',
    'Verfication': 'verfication',
    'Documentation & CRM Updates': 'documentation_crm',
    'Documentation / CRM Updates': 'documentation_crm',
    'Documentation': 'documentation_crm',
    'CRM Updates': 'documentation_crm',
    'Workflow': 'workflow',
    'Ownership': 'ownership'
  };

  const SALES_RET_COMMENT_MAPPING = {
    interaction_protocols: 'comment_interaction_protocols',
    understanding: 'comment_Understanding',
    'effectiveness_&_FCR': 'comment_Effectiveness_&_FCR',
    'engagement_&_Langauge': 'comment_Engagement_&_Langauge',
    retention_skills: 'comment_Retention_Skills',
    offering_alternatives: 'comment_Offering_Alternatives',
    product_awareness: 'comment_Product_Awareness',
    process_awareness: 'comment_Process_Awareness',
    tempo_values: 'comment_Tempo_Values',
    verfication: 'comment_Verification',
    documentation_crm: 'comment_Documentation_crm',
    workflow: 'comment_Workflow',
    ownership: 'comment_ownership'
  };

  const T2_OS_DB_MAPPING = {
    'Interaction Protocols': 'interaction_protocols',
    'Understanding': 'understanding',
    'Effectiveness & FCR': 'effectiveness_&_FCR',
    'Engagement & Langauge': 'engagement_&_Langauge',
    'Engagement & Language': 'engagement_&_Langauge',
    'Retention Skills/Sales Skills': 'retention_Skills',
    'Retention / Sales Skills': 'retention_Skills',
    'Offering Alternatives/Options': 'offering_Alternatives',
    'Offering Alternatives / Options': 'offering_Alternatives',
    'Product Awareness': 'product_Awareness',
    'Process Awareness': 'process_Awareness',
    'Tempo Values': 'tempo_Values',
    'Verification': 'verfication',
    'Verfication': 'verfication',
    'Documentation': 'documentation',
    'CRM Updates': 'crm_updates',
    'Workflow': 'workflow',
    'Ownership': 'ownership'
  };

  const T2_OS_COMMENT_MAPPING = {
    interaction_protocols: 'comment_interaction_protocols',
    understanding: 'comment_Understanding',
    'effectiveness_&_FCR': 'comment_Effectiveness_&_FCR',
    'engagement_&_Langauge': 'comment_Engagement_&_Langauge',
    retention_Skills: 'comment_Retention_Skills',
    offering_Alternatives: 'comment_Offering_Alternatives',
    product_Awareness: 'comment_Product_Awareness',
    process_Awareness: 'comment_Process_Awareness',
    tempo_Values: 'comment_Tempo_Values',
    verfication: 'comment_Verfication',
    documentation: 'comment_Documentation',
    crm_updates: 'comment_CRM_Updates',
    workflow: 'comment_Workflow',
    ownership: 'comment_ownership'
  };

  const WINS_ATTRIBUTE_COLUMNS = [
    { label: 'Brand Energy & Protocol', score: 10, answerKey: 'brand_energy_protocol', commentKey: 'brand_energy_protocol_comment' },
    { label: 'Discovery & History Review', score: 15, answerKey: 'discovery_history_review', commentKey: 'discovery_history_review_comment' },
    { label: 'Clarity and Concise Explaination', score: 10, answerKey: 'clarity_and_concise_explaination', commentKey: 'clarity_and_concise_explaination_comment' },
    { label: 'Human Engagement & Soft Skills', score: 15, answerKey: 'human_engagement_soft_skills', commentKey: 'human_engagement_soft_skills_comment' },
    { label: 'Value Positioning & Objection Handling', score: 20, answerKey: 'value_positioning_objection_handling', commentKey: 'value_positioning_objection_handling_comment' },
    { label: 'Tailored Concessions & Alternatives', score: 10, answerKey: 'tailored_concessions_alternatives', commentKey: 'tailored_concessions_alternatives_comment' },
    { label: 'Closing & FCR', score: 10, answerKey: 'closing_fcr', commentKey: 'closing_fcr_comment' },
    { label: 'Product Awareness', score: 0, answerKey: 'product_awareness', commentKey: 'product_awareness_comment' },
    { label: 'Brand Representation and Ownership', score: 0, answerKey: 'brand_representation_ownership', commentKey: 'brand_representation_ownership_comment' },
    { label: 'Process Awareness', score: 0, answerKey: 'process_awareness', commentKey: 'process_awareness_comment' },
    { label: 'Verfication', score: 0, answerKey: 'verfication', commentKey: 'verfication_comment' },
    { label: 'Documentation & CRM Updates', score: 10, answerKey: 'documentation_crm_updates', commentKey: 'documentation_crm_updates_comment' }
  ];

  const SOURCE_CONFIGS = {
    'mx-t1-support': {
      label: 'MX T1 Support',
      submissionTable: 'T1_QA_New_Scorecards',
      attributesTable: 'T1_SC_Att',
      parseAttributes: parseMxT1Attributes
    },
    'my-performance-t1': {
      label: 'MX T1 Support',
      submissionTable: 'T1_QA_New_Scorecards',
      attributesTable: 'T1_SC_Att',
      parseAttributes: parseMxT1Attributes
    },
    'mx-t1-sms': {
      label: 'MX T1 SMS',
      submissionTable: 'sms_scorecard',
      attributesTable: 'sms_Attributes',
      parseAttributes: parseSmsAttributes
    },
    'mx-t2-ps': {
      label: 'Product Support',
      submissionTable: 't2_ps_scorecards',
      attributesTable: 'ps_attributes',
      parseAttributes: parsePsAttributes
    },
    'my-performance-t2-ps': {
      label: 'Product Support',
      submissionTable: 'T2_QA_PS_New_Scorecards',
      attributesTable: 'ps_attributes',
      parseAttributes: parsePsAttributes
    },
    'mx-t2-order-support': {
      label: 'MX T2 Order Support',
      submissionTable: 'sales_ret_audits',
      attributesTable: 'sales_ret_att',
      parseAttributes: parseSalesRetentionAttributes
    },
    'sales-retention': {
      label: 'Sales / Retention',
      submissionTable: 'T2_OS_NEW_2025',
      attributesTable: 'New_SC_Attributes',
      parseAttributes: parseT2OsAttributes
    },
    'wins': {
      label: 'Wins Scorecard',
      submissionTable: 'winsAuditSubmissions',
      attributesTable: 'winsAttributes',
      parseAttributes: parseWinsAttributes
    }
  };

  const state = {
    config: { restUrl: '', apiKey: '', serviceKey: '' },
    showAllAttributes: false,
    lastRenderedAttributes: [],
    lastRenderedRow: null,
    lastAppealData: null
  };

  document.addEventListener('DOMContentLoaded', init);

  async function init() {
    const params = new URLSearchParams(window.location.search);
    const scorecardKey = normalizeSourceKey(params.get('scorecard'));
    const caseId = (params.get('id') || '').trim();
    const source = SOURCE_CONFIGS[scorecardKey];

    if (!scorecardKey || !source || !caseId) {
      renderStatus('Missing or invalid audit link. Open this page using an appeal email link.', true);
      return;
    }

    try {
      await loadDatabaseConfig();
      const submissionRow = await fetchSingleRow(source.submissionTable, caseId);
      if (!submissionRow) {
        renderStatus(`No audit was found for case #${escapeHtml(caseId)} in ${escapeHtml(source.label)}.`, true);
        return;
      }
      const attributeRows = await fetchAttributeRows(source.attributesTable);
      const parsedAttributes = source.parseAttributes(submissionRow, attributeRows);
      const appealRows = await fetchAppealRows(scorecardKey, caseId);
      renderAudit(source, submissionRow, parsedAttributes, appealRows);
    } catch (error) {
      console.error('Failed to load audit details', error);
      renderStatus(`Failed to load audit details: ${escapeHtml(error && error.message ? error.message : String(error))}`, true);
    }
  }

  async function loadDatabaseConfig() {
    const res = await fetch('/database_config.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`Unable to load database config (${res.status})`);
    const json = await res.json();
    state.config.restUrl = json?.supabase?.rest_url || '';
    state.config.apiKey = json?.supabase?.client_api_key || '';
    state.config.serviceKey = json?.supabase?.service_key || '';
    if (!state.config.restUrl || !state.config.apiKey) {
      throw new Error('Supabase configuration is incomplete');
    }
  }

  function authHeaders(useServiceKey) {
    const key = useServiceKey && state.config.serviceKey ? state.config.serviceKey : state.config.apiKey;
    const token = localStorage.getItem('login_token') || '';
    const bearer = useServiceKey && state.config.serviceKey
      ? state.config.serviceKey
      : (token && token.length > 20 ? token : state.config.apiKey);
    return {
      apikey: key,
      Authorization: `Bearer ${bearer}`
    };
  }

  async function fetchJson(url) {
    let res = await fetch(url, { headers: authHeaders(false), cache: 'no-store' });
    if (!res.ok && (res.status === 401 || res.status === 403 || res.status === 406)) {
      res = await fetch(url, { headers: authHeaders(true), cache: 'no-store' });
    }
    if (!res.ok) throw new Error(await res.text() || `Request failed (${res.status})`);
    return res.json();
  }

  async function fetchSingleRow(table, caseId) {
    const url = `${state.config.restUrl}/${table}?select=*&id=eq.${encodeURIComponent(caseId)}&limit=1`;
    const rows = await fetchJson(url);
    return Array.isArray(rows) && rows.length ? rows[0] : null;
  }

  async function fetchAttributeRows(table) {
    if (!table) return [];
    const url = `${state.config.restUrl}/${table}?select=*`;
    const rows = await fetchJson(url);
    return Array.isArray(rows) ? rows.slice().sort(sortAttributeRows) : [];
  }

  async function fetchAppealRows(scorecardKey, caseId) {
    const url = `${state.config.restUrl}/audit_appeal_points?select=*&scorecard_key=eq.${encodeURIComponent(scorecardKey)}&audit_id=eq.${encodeURIComponent(caseId)}&order=created_at.asc`;
    try {
      const rows = await fetchJson(url);
      return Array.isArray(rows) ? rows : [];
    } catch (_) {
      return [];
    }
  }

  function sortAttributeRows(a, b) {
    return parseNumber(a?.ID ?? a?.id, 9999) - parseNumber(b?.ID ?? b?.id, 9999);
  }

  function renderAudit(source, row, attributes, appealRows) {
    state.showAllAttributes = false;
    const conversationId = pickValue(row, [
      'conversation_id', 'Conversation_ID', 'conversationId', 'conv_id',
      'conversation', 'chat_id', 'freshchat_conversation_id', 'ticket_id'
    ]);
    const conversationUrl = pickValue(row, ['url', 'URL']) || buildFreshworksUrl(conversationId);
    const createdAt = pickValue(row, ['created_at', 'date_created', 'createdAt']);
    const title = `Case #${pickValue(row, ['id'])} - ${source.label}`;
    const subtitle = createdAt ? `Created ${formatDate(createdAt)}` : 'Audit details';
    const appealData = parseAgentAppealDetails(row, attributes, appealRows);
    const enrichedAttributes = enrichAttributesWithAppeals(attributes, appealData);

    renderStatus('', false);
    document.getElementById('auditContent').style.display = '';
    document.getElementById('auditTitle').textContent = title;
    document.getElementById('auditSubtitle').textContent = subtitle;
    renderChips(source, row, conversationId);
    renderConversationLink(conversationUrl);
    renderSubmission(row, enrichedAttributes, source);
    renderAttributes(enrichedAttributes, row, appealData);
  }

  function renderConversationLink(url) {
    const link = document.getElementById('conversationLink');
    if (url) {
      link.href = url;
      link.style.display = '';
    } else {
      link.style.display = 'none';
    }
  }

  function renderChips(source, row, conversationId) {
    const chipContainer = document.getElementById('auditChips');
    const chips = [
      ['Scorecard', source.label],
      ['Case ID', pickValue(row, ['id'])],
      ['Conversation', conversationId],
      ['Agent', pickValue(row, ['agent_name', 'Agent_Name'])],
      ['Taker', pickValue(row, ['taker_name', 'Taker_Name'])],
      ['Final Score', pickValue(row, ['final_score', 'Final_Score'])],
      ['Monitoring Type', pickValue(row, ['monitoring_type', 'Monitoring_Type'])],
      ['Appealed', pickValue(row, ['appealed', 'Appealed'])],
      ['Acknowledged', pickValue(row, ['agent_acknowledge', 'Agent_Acknowledge'])]
    ].filter(([, value]) => String(value || '').trim() !== '');

    chipContainer.innerHTML = chips.map(([label, value]) => (
      `<span class="details-chip"><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</span>`
    )).join('');
  }

  function renderSubmission(row, attributes, source) {
    const section = document.getElementById('submissionSection');
    const content = document.getElementById('submissionGrid');
    const excluded = new Set(
      attributes.flatMap((item) => [item.valueKey, item.commentKey]).filter(Boolean).map((key) => normalizeToken(key))
    );
    excluded.add(normalizeToken('id'));

    const snapshotFields = [
      ['Scorecard', source.label],
      ['Case ID', pickValue(row, ['id'])],
      ['Conversation ID', pickValue(row, ['conversation_id', 'Conversation_ID', 'conversationId'])],
      ['Final Score', pickValue(row, ['final_score', 'Final_Score'])],
      ['Status', pickValue(row, ['ticket_status', 'Ticket_Status', 'status'])],
      ['Channel', pickValue(row, ['channel', 'Channel'])],
      ['Queue', pickValue(row, ['queue'])],
      ['Monitoring Type', pickValue(row, ['monitoring_type', 'Monitoring_Type'])],
      ['Interaction Related To', pickValue(row, ['interaction_related_to', 'Interaction_Related_To'])],
      ['Appealed', pickValue(row, ['appealed', 'Appealed'])],
      ['Acknowledged', pickValue(row, ['agent_acknowledge', 'Agent_Acknowledge'])],
      ['Created At', pickValue(row, ['created_at', 'date_created', 'createdAt'])]
    ];

    const peopleFields = [
      ['Agent Name', pickValue(row, ['agent_name', 'Agent_Name'])],
      ['Agent Email', pickValue(row, ['agent_email', 'Agent_Email'])],
      ['Taker Name', pickValue(row, ['taker_name', 'Taker_Name'])],
      ['Taker Email', pickValue(row, ['taker_email', 'Taker_Email'])],
      ['SME Name', pickValue(row, ['sme_name', 'SME_Name'])],
      ['URL', pickValue(row, ['url', 'URL'])]
    ];

    const noteFields = [
      ['Agent Appeal Comment', pickValue(row, ['agent_appeal_comments', 'Agent_Appeal_Comments'])],
      ['QA Reply', pickValue(row, ['qa_appeal_comments_reply', 'QA_Appeal_Comments_Reply'])],
      ['General Comments', pickValue(row, ['general_comments', 'General_Comments'])],
      ['Sales Comments', pickValue(row, ['sales_comments', 'Sales_Comments'])],
      ['SME Related Comments', pickValue(row, ['comments_sme_related', 'Comments_SME_Related'])]
    ].filter(([, value]) => String(value || '').trim() !== '' && String(value).trim().toLowerCase() !== 'na');

    const usedKeys = new Set(
      [
        'id', 'conversation_id', 'Conversation_ID', 'conversationId', 'final_score', 'Final_Score',
        'ticket_status', 'Ticket_Status', 'status', 'channel', 'Channel', 'queue', 'monitoring_type',
        'Monitoring_Type', 'interaction_related_to', 'Interaction_Related_To', 'appealed', 'Appealed',
        'agent_acknowledge', 'Agent_Acknowledge', 'created_at', 'date_created', 'createdAt',
        'agent_name', 'Agent_Name', 'agent_email', 'Agent_Email', 'taker_name', 'Taker_Name',
        'taker_email', 'Taker_Email', 'sme_name', 'SME_Name', 'url', 'URL',
        'agent_appeal_comments', 'Agent_Appeal_Comments', 'qa_appeal_comments_reply', 'QA_Appeal_Comments_Reply',
        'general_comments', 'General_Comments', 'sales_comments', 'Sales_Comments',
        'comments_sme_related', 'Comments_SME_Related'
      ].map((key) => normalizeToken(key))
    );

    const extraFields = Object.keys(row)
      .filter((key) => {
        const normalized = normalizeToken(key);
        if (!normalized || excluded.has(normalized) || usedKeys.has(normalized)) return false;
        if (normalized.startsWith('comments_') || normalized.startsWith('comment_') || normalized.startsWith('com_')) return false;
        const value = row[key];
        return value != null && String(value).trim() !== '';
      })
      .slice(0, 12)
      .map((key) => [prettyLabel(key), row[key]]);

    content.innerHTML = `
      <div class="submission-layout">
        <div class="summary-card">
          <h3 class="subsection-title">Audit Snapshot</h3>
          <div class="details-grid details-grid-compact">
            ${snapshotFields.map(([label, value]) => renderDetailField(label, value)).join('')}
          </div>
        </div>
        <div class="summary-card">
          <h3 class="subsection-title">People & Context</h3>
          <div class="details-grid details-grid-compact">
            ${peopleFields.map(([label, value]) => renderDetailField(label, value)).join('')}
          </div>
        </div>
        ${noteFields.length ? `
          <div class="summary-card">
            <h3 class="subsection-title">Notes</h3>
            <div class="notes-grid">
              ${noteFields.map(([label, value]) => renderNoteCard(label, value)).join('')}
            </div>
          </div>
        ` : ''}
        ${extraFields.length ? `
          <details class="extra-fields">
            <summary>Show additional audit fields</summary>
            <div class="details-grid details-grid-compact extra-fields-grid">
              ${extraFields.map(([label, value]) => renderDetailField(label, value)).join('')}
            </div>
          </details>
        ` : ''}
      </div>
    `;

    section.style.display = content.innerHTML.trim() ? '' : 'none';
  }

  function renderAttributes(attributes, row, appealData) {
    const section = document.getElementById('attributesSection');
    const content = document.getElementById('attributesContent');
    const toolbar = document.getElementById('attributesToolbar');
    if (!attributes.length) {
      section.style.display = 'none';
      return;
    }

    state.lastRenderedAttributes = attributes;
    state.lastRenderedRow = row;
    state.lastAppealData = appealData;

    const appealedOnly = attributes.filter((item) => item.isAppealedCard);
    const visibleAttributes = state.showAllAttributes ? attributes : appealedOnly;
    renderAttributeToolbar(toolbar, row, attributes.length, appealedOnly.length, appealData);

    if (!visibleAttributes.length) {
      content.innerHTML = `
        <div class="attrs-empty">
          No attribute-level appeal points were saved for this audit. This record may have been submitted through an older appeal flow that only stored a general appeal status. Use <strong>Show All Cards</strong> to review the full scorecard.
        </div>
      `;
      section.style.display = '';
      return;
    }

    const groups = new Map();
    visibleAttributes.forEach((item) => {
      const group = item.group || 'Attributes';
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(item);
    });

    content.innerHTML = Array.from(groups.entries()).map(([group, items]) => (
      `<div class="attrs-group">
        <h3 class="attrs-group-title">${escapeHtml(group)}</h3>
        <div class="attrs-card-grid">
          ${items.map((item) => `
            <article class="attr-card">
              <div class="attr-card-header">
                <div class="attr-card-title-wrap">
                  <h4 class="attr-card-title">${escapeHtml(item.label)}</h4>
                  <div class="attr-card-meta">
                    <span class="attr-pill">${escapeHtml(formatValue(item.value) || 'N/A')}</span>
                    <span class="attr-pill attr-pill-muted">Max ${escapeHtml(item.maxScore)}</span>
                  </div>
                </div>
              </div>
              ${item.criteria ? `<div class="attr-panel"><div class="attr-panel-label">Criteria</div><div class="attr-panel-text">${escapeHtml(item.criteria)}</div></div>` : ''}
              <div class="attr-panel${item.comment ? ' has-comment' : ''}">
                <div class="attr-panel-label">Auditor Comment</div>
                <div class="attr-panel-text${item.comment ? ' has-comment' : ' is-muted'}">${escapeHtml(item.comment || 'No comment was added for this attribute.')}</div>
              </div>
              <div class="attr-panel agent-comment">
                <div class="attr-panel-label">Agent Appeal Comment</div>
                <div class="attr-panel-text${item.agentAppealComment ? ' agent-comment' : ' is-muted'}">${escapeHtml(item.agentAppealComment || 'No appeal comment was added by the agent for this attribute.')}</div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>`
    )).join('');

    section.style.display = '';
  }

  function renderAttributeToolbar(toolbar, row, totalCount, appealedCount, appealData) {
    if (!toolbar) return;
    const isAppealedAudit = /^(true|yes)$/i.test(String(pickValue(row, ['appealed', 'Appealed']) || '').trim());
    const hasSavedMapping = Boolean(appealData && appealData.appealedTokens && appealData.appealedTokens.size);
    const visibleCount = state.showAllAttributes ? totalCount : appealedCount;
    const summaryText = !state.showAllAttributes && !hasSavedMapping && isAppealedAudit
      ? 'No saved appealed-point mapping was found for this audit.'
      : `Showing ${escapeHtml(visibleCount)} of ${escapeHtml(totalCount)} cards.`;
    toolbar.innerHTML = `
      <span class="section-note">${summaryText}</span>
      <button id="toggleAllAttributesBtn" type="button" class="details-btn details-btn-filter">
        ${state.showAllAttributes ? 'Show Appealed Cards' : 'Show All Cards'}
      </button>
    `;
    const toggleBtn = document.getElementById('toggleAllAttributesBtn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        state.showAllAttributes = !state.showAllAttributes;
        renderAttributes(state.lastRenderedAttributes || [], state.lastRenderedRow || {}, state.lastAppealData || null);
      });
    }
  }

  function renderStatus(message, isError) {
    const status = document.getElementById('auditStatus');
    const content = document.getElementById('auditContent');
    status.textContent = message || '';
    status.className = `status-box${isError ? ' error' : ''}`;
    status.style.display = message ? '' : 'none';
    content.style.display = message ? 'none' : '';
  }

  function normalizeSourceKey(value) {
    return String(value || '').trim().toLowerCase();
  }

  function normalizeToken(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_|_$/g, '');
  }

  function pickValue(row, candidates, fallback) {
    const keys = Object.keys(row || {});
    for (const candidate of candidates || []) {
      if (!candidate) continue;
      const exact = keys.find((key) => key === candidate);
      if (exact && row[exact] != null && row[exact] !== '') return row[exact];
      const normalized = normalizeToken(candidate);
      const fuzzy = keys.find((key) => normalizeToken(key) === normalized);
      if (fuzzy && row[fuzzy] != null && row[fuzzy] !== '') return row[fuzzy];
    }
    return fallback || '';
  }

  function parseNumber(value, fallback) {
    const parsed = Number(String(value == null ? '' : value).replace(/[^0-9.-]/g, ''));
    return Number.isFinite(parsed) ? parsed : (fallback == null ? 0 : fallback);
  }

  function prettyLabel(key) {
    return String(key || '')
      .replace(/_/g, ' ')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function formatValue(value) {
    if (Array.isArray(value)) return value.join(', ');
    if (typeof value === 'object' && value !== null) return JSON.stringify(value, null, 2);
    const text = String(value);
    if (text.toLowerCase() === 'true') return 'Yes';
    if (text.toLowerCase() === 'false') return 'No';
    if (/^\d{4}-\d{2}-\d{2}[ t]/.test(text) || /^\d{4}-\d{2}-\d{2}$/.test(text)) return formatDate(text);
    return text;
  }

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return date.toLocaleString();
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildFreshworksUrl(conversationId) {
    const id = String(conversationId || '').trim();
    if (!id) return '';
    return `https://tempo-support.myfreshworks.com/crm/messaging/a/770177527280330/inbox/27/0/conversation/${encodeURIComponent(id)}`;
  }

  function buildAttributeFromTable(item, value, comment, fallbackGroup, valueKey, commentKey) {
    return {
      group: item.group || fallbackGroup || 'Attributes',
      label: item.label || item.Subcategory || '',
      criteria: item.criteria || item.Criteria || '',
      maxScore: item.maxScore != null ? item.maxScore : parseNumber(item.Score, 0),
      value: value == null ? '' : value,
      comment: comment || '',
      valueKey,
      commentKey
    };
  }

  function enrichAttributesWithAppeals(attributes, appealData) {
    return attributes.map((item) => {
      const token = normalizeToken(item.label);
      const agentAppealComment = appealData.commentsByToken.get(token) || '';
      const isAppealedCard = appealData.appealedTokens.has(token) || String(agentAppealComment).trim() !== '';
      return Object.assign({}, item, {
        agentAppealComment,
        isAppealedCard
      });
    });
  }

  function parseAgentAppealDetails(row, attributes, appealRows) {
    const fromTable = parseAppealRows(appealRows, attributes);
    if (fromTable.appealedTokens.size || fromTable.commentsByToken.size || fromTable.generalComments.length) {
      return fromTable;
    }

    const raw = String(pickValue(row, ['agent_appeal_comments', 'Agent_Appeal_Comments']) || '').trim();
    const commentsByToken = new Map();
    const appealedTokens = new Set();
    if (!raw) {
      return { raw, commentsByToken, appealedTokens, generalComments: [] };
    }

    const aliases = buildAppealAliases(attributes);
    let currentToken = '';
    raw.split(/\r?\n/).forEach((line) => {
      const trimmed = String(line || '').trim();
      if (!trimmed) return;
      const matched = matchAppealAlias(trimmed, aliases);
      if (matched) {
        currentToken = matched.token;
        appealedTokens.add(currentToken);
        const existing = commentsByToken.get(currentToken) || '';
        const nextText = matched.comment || '';
        commentsByToken.set(currentToken, [existing, nextText].filter(Boolean).join(existing && nextText ? '\n' : ''));
        return;
      }
      if (currentToken) {
        const existing = commentsByToken.get(currentToken) || '';
        commentsByToken.set(currentToken, existing ? `${existing}\n${trimmed}` : trimmed);
      }
    });

    return { raw, commentsByToken, appealedTokens, generalComments: [] };
  }

  function parseAppealRows(appealRows, attributes) {
    const commentsByToken = new Map();
    const appealedTokens = new Set();
    const generalComments = [];
    const validTokens = new Set((attributes || []).map((item) => normalizeToken(item.label)));

    (appealRows || []).forEach((row) => {
      const labelToken = normalizeToken(row.attribute_label);
      const keyToken = normalizeToken(row.attribute_key);
      const token = validTokens.has(labelToken) ? labelToken : (validTokens.has(keyToken) ? keyToken : '');
      const commentText = String(row.agent_comment || '').trim();
      if (!token) {
        if (commentText) generalComments.push(commentText);
        return;
      }
      appealedTokens.add(token);
      if (commentText) {
        const existing = commentsByToken.get(token) || '';
        commentsByToken.set(token, existing ? `${existing}\n${commentText}` : commentText);
      }
    });

    return { raw: '', commentsByToken, appealedTokens, generalComments };
  }

  function buildAppealAliases(attributes) {
    return (attributes || [])
      .map((item) => ({
        label: String(item.label || '').trim(),
        token: normalizeToken(item.label)
      }))
      .filter((item) => item.label && item.token)
      .sort((a, b) => b.label.length - a.label.length);
  }

  function matchAppealAlias(line, aliases) {
    const trimmed = String(line || '').trim();
    for (const alias of aliases) {
      const prefix = trimmed.slice(0, alias.label.length);
      if (normalizeToken(prefix) !== alias.token) continue;
      const remainder = trimmed.slice(alias.label.length);
      if (remainder && !/^\s*(?::|-|$)/.test(remainder)) continue;
      return {
        token: alias.token,
        comment: remainder.replace(/^\s*[:\-]\s*/, '').trim()
      };
    }
    return null;
  }

  function parseMxT1Attributes(row, attributeRows) {
    return attributeRows.map((item) => {
      const label = String(item.Subcategory || '').trim();
      const field = getMxT1Field(label);
      return buildAttributeFromTable(
        item,
        pickAttributeValue(row, label, field.valueKey, field.extraValueKeys),
        pickAttributeComment(row, label, field.commentKey, [
          ...(field.extraCommentKeys || []),
          `Comments_${label}`,
          `Comments_${label.replace(/\s+/g, '_')}`,
          label.includes('Brand Representation') ? 'Comments_Ownership' : ''
        ]),
        field.group || 'Attributes',
        field.valueKey,
        field.commentKey
      );
    }).filter((item) => item.label);
  }

  function parseSmsAttributes(row, attributeRows) {
    const sourceRows = attributeRows.length ? attributeRows : SMS_FALLBACK_ATTRIBUTES;
    return sourceRows.map((item) => {
      const label = String(item.Subcategory || '').trim();
      const normalized = label.replace(/\s+/g, '_');
      const valueKey = normalized;
      const commentKey = `com_${normalized}`;
      return buildAttributeFromTable(
        item,
        pickAttributeValue(row, label, valueKey),
        pickAttributeComment(row, label, commentKey),
        'SMS Attributes',
        valueKey,
        commentKey
      );
    }).filter((item) => item.label);
  }

  function parsePsAttributes(row, attributeRows) {
    const byLabel = new Map(attributeRows.map((item) => [normalizeToken(item.Subcategory || item.Criteria || item.label), item]));
    return PS_ATTR_MAP.map((def) => {
      const item = byLabel.get(normalizeToken(def.label)) || { Subcategory: def.label, Criteria: '', Score: 0 };
      return buildAttributeFromTable(
        item,
        pickAttributeValue(row, def.label, def.valueKey),
        pickAttributeComment(row, def.label, def.commentKey),
        def.group,
        def.valueKey,
        def.commentKey
      );
    });
  }

  function parseSalesRetentionAttributes(row, attributeRows) {
    return attributeRows.map((item) => {
      const label = String(item.Subcategory || '').trim();
      const valueKey = SALES_RET_DB_MAPPING[label];
      const commentKey = valueKey ? SALES_RET_COMMENT_MAPPING[valueKey] : '';
      return buildAttributeFromTable(
        item,
        pickAttributeValue(row, label, valueKey),
        pickAttributeComment(row, label, commentKey),
        'Attributes',
        valueKey,
        commentKey
      );
    }).filter((item) => item.label);
  }

  function parseT2OsAttributes(row, attributeRows) {
    return attributeRows.map((item) => {
      const label = String(item.Subcategory || '').trim();
      const valueKey = T2_OS_DB_MAPPING[label];
      const commentKey = valueKey ? T2_OS_COMMENT_MAPPING[valueKey] : '';
      return buildAttributeFromTable(
        item,
        pickAttributeValue(row, label, valueKey),
        pickAttributeComment(row, label, commentKey),
        'Attributes',
        valueKey,
        commentKey
      );
    }).filter((item) => item.label);
  }

  function parseWinsAttributes(row, attributeRows) {
    const byLabel = new Map(attributeRows.map((item) => [normalizeToken(item.category || item.Subcategory), item]));
    return WINS_ATTRIBUTE_COLUMNS.map((def) => {
      const item = byLabel.get(normalizeToken(def.label)) || { category: def.label, criteria: '', score: def.score };
      return {
        group: 'Wins Attributes',
        label: def.label,
        criteria: item.criteria || item.Criteria || '',
        maxScore: item.score != null ? parseNumber(item.score, def.score) : def.score,
        value: pickAttributeValue(row, def.label, def.answerKey),
        comment: pickAttributeComment(row, def.label, def.commentKey),
        valueKey: def.answerKey,
        commentKey: def.commentKey
      };
    });
  }

  function renderDetailField(label, value) {
    if (value == null || String(value).trim() === '') return '';
    const text = formatValue(value);
    const classes = ['details-field'];
    if (looksLikeUrl(text)) classes.push('is-link');
    else if (text.length > 32 || /created at|interaction related to|email/i.test(label)) classes.push('is-wide');
    const renderedValue = looksLikeUrl(text)
      ? `<a class="details-link" href="${escapeHtml(text)}" target="_blank" rel="noopener noreferrer">${escapeHtml(getLinkLabel(label, text))}</a>`
      : escapeHtml(text);
    return `
      <div class="${classes.join(' ')}">
        <div class="details-field-label">${escapeHtml(label)}</div>
        <div class="details-field-value">${renderedValue}</div>
      </div>
    `;
  }

  function renderNoteCard(label, value) {
    return `
      <div class="note-card">
        <div class="note-card-label">${escapeHtml(label)}</div>
        <div class="note-card-value">${escapeHtml(formatValue(value))}</div>
      </div>
    `;
  }

  function pickAttributeValue(row, label, valueKey, extraCandidates) {
    return pickValue(row, [
      valueKey,
      ...(extraCandidates || []),
      label,
      label.replace(/\s+/g, '_'),
      normalizeToken(label)
    ]);
  }

  function pickAttributeComment(row, label, commentKey, extraCandidates) {
    const valueToken = normalizeToken(label);
    const keyToken = normalizeToken(commentKey);
    const candidates = [
      commentKey,
      ...(extraCandidates || []),
      `Comments_${label}`,
      `Comments_${label.replace(/\s+/g, '_')}`,
      `comment_${label.replace(/\s+/g, '_')}`,
      `com_${label.replace(/\s+/g, '_')}`,
      `Comments_${valueToken}`,
      `comment_${valueToken}`,
      `com_${valueToken}`
    ].filter(Boolean);

    const direct = pickValue(row, candidates);
    if (String(direct || '').trim() !== '') return direct;

    const rowKeys = Object.keys(row || {});
    const fuzzy = rowKeys.find((key) => {
      const normalized = normalizeToken(key);
      if (!(normalized.startsWith('comments_') || normalized.startsWith('comment_') || normalized.startsWith('com_'))) return false;
      return normalized.includes(valueToken) || (keyToken && normalized.includes(keyToken));
    });
    return fuzzy ? row[fuzzy] : '';
  }

  function getMxT1Field(label) {
    const token = normalizeToken(label);
    if (MX_T1_FIELDS[token]) return MX_T1_FIELDS[token];
    const entry = Object.values(MX_T1_FIELDS).find((field) =>
      Array.isArray(field.aliases) && field.aliases.some((alias) => normalizeToken(alias) === token)
    );
    return entry || {};
  }

  function looksLikeUrl(value) {
    return /^https?:\/\//i.test(String(value || '').trim());
  }

  function getLinkLabel(label, url) {
    const lowerLabel = String(label || '').toLowerCase();
    if (lowerLabel === 'url') return 'Open Conversation';
    if (lowerLabel.includes('conversation')) return 'Open Conversation';
    if (looksLikeUrl(url)) return 'Open Link';
    return formatValue(url);
  }
}());
