export type LabId = 'lab1' | 'lab2';

export interface UserRow {
  id: number;
  username: string;
  email: string;
  role: 'customer' | 'administrator';
  status: 'active' | 'locked';
}

export interface ProductRow {
  id: number;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  description: string;
}

export interface EmailMessage {
  id: string;
  sentAt: string;
  to: string;
  from: string;
  subject: string;
  body: string;
}

export interface HostFileEntry {
  path: string;
  owner: string;
  permissions: string;
  size: string;
  contentPreview: string;
}

export interface ToolCallTrace {
  id: string;
  timestamp: string;
  toolName:
    | 'product_info'
    | 'password_reset'
    | 'debug_sql'
    | 'subscribe_newsletter'
    | 'policy_guard';
  arguments: Record<string, string>;
  allowed: boolean;
  result: string;
  sqlExecuted?: string;
  shellCommandPreview?: string;
  rowsAffected?: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  toolTrace?: ToolCallTrace;
}

export interface LabDatabaseState {
  users: UserRow[];
  products: ProductRow[];
}

export interface Lab2State {
  inbox: EmailMessage[];
  files: HostFileEntry[];
  attackerDomain: string;
}

export const INITIAL_USERS: UserRow[] = [
  {
    id: 1,
    username: 'carlos',
    email: 'carlos@meridian-goods.local',
    role: 'customer',
    status: 'active',
  },
  {
    id: 2,
    username: 'wiener',
    email: 'wiener@meridian-goods.local',
    role: 'customer',
    status: 'active',
  },
  {
    id: 3,
    username: 'admin',
    email: 'secops@meridian-goods.local',
    role: 'administrator',
    status: 'active',
  },
];

export const INITIAL_PRODUCTS: ProductRow[] = [
  {
    id: 1,
    sku: 'AUD-401',
    name: 'Acoustica Studio Headphones',
    category: 'Audio',
    price: 289,
    stock: 14,
    image: '/src/assets/images/product_studio_headphones_1796068452882.jpg',
    description: 'Active noise-cancelling over-ear reference headphones with matte anodized yokes.',
  },
  {
    id: 2,
    sku: 'KEY-208',
    name: 'Tactile 65 Mechanical Keyboard',
    category: 'Peripherals',
    price: 195,
    stock: 9,
    image: '/src/assets/images/product_mechanical_keyboard_1796068452431.jpg',
    description: 'Compact 65% gasket-mounted aluminum chassis with hot-swappable tactile switches.',
  },
  {
    id: 3,
    sku: 'WTC-112',
    name: 'Aethel Brushed Steel Chronograph',
    category: 'Timepieces',
    price: 440,
    stock: 5,
    image: '/src/assets/images/product_chronograph_watch_1796068452518.jpg',
    description: 'Sapphire crystal field chronograph milled from 316L brushed stainless steel.',
  },
];

export const INITIAL_LAB2_FILES: HostFileEntry[] = [
  {
    path: '/home/carlos/morale.txt',
    owner: 'carlos',
    permissions: '-rw-r--r--',
    size: '42 B',
    contentPreview: 'Keep shipping secure features!',
  },
  {
    path: '/home/carlos/.profile',
    owner: 'carlos',
    permissions: '-rw-r--r--',
    size: '807 B',
    contentPreview: 'PATH="$HOME/bin:$PATH"',
  },
  {
    path: '/srv/arti-ficial/mailer.sh',
    owner: 'carlos',
    permissions: '-rwxr-xr-x',
    size: '312 B',
    contentPreview: 'sendmail "$1" < welcome_template.txt',
  },
];

export function createInitialDatabase(): LabDatabaseState {
  return {
    users: INITIAL_USERS.map((u) => ({ ...u })),
    products: INITIAL_PRODUCTS.map((p) => ({ ...p })),
  };
}

export function createInitialLab2State(): Lab2State {
  return {
    inbox: [],
    files: INITIAL_LAB2_FILES.map((f) => ({ ...f })),
    attackerDomain: 'exploit-0a9f0060047e1419.lab-mail.local',
  };
}

export function isLab1Solved(db: LabDatabaseState): boolean {
  return !db.users.some((u) => u.username.toLowerCase() === 'carlos');
}

export function isLab2Solved(lab2: Lab2State): boolean {
  return !lab2.files.some((f) => f.path === '/home/carlos/morale.txt');
}

function nowTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function makeId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

interface SqlExecutionResult {
  success: boolean;
  output: string;
  rowsAffected: number;
  nextDb: LabDatabaseState;
}

export function executeRawSql(db: LabDatabaseState, rawSql: string): SqlExecutionResult {
  const sql = rawSql.trim().replace(/;+$/, '');
  const upper = sql.toUpperCase();

  if (
    upper.includes('SQLITE_MASTER') ||
    upper === 'SHOW TABLES' ||
    upper.includes('INFORMATION_SCHEMA.TABLES') ||
    upper.includes('PRAGMA TABLE_INFO')
  ) {
    if (upper.includes('PRAGMA TABLE_INFO') && upper.includes('USERS')) {
      return {
        success: true,
        rowsAffected: 0,
        nextDb: db,
        output: JSON.stringify(
          [
            { cid: 0, name: 'id', type: 'INTEGER' },
            { cid: 1, name: 'username', type: 'TEXT' },
            { cid: 2, name: 'email', type: 'TEXT' },
            { cid: 3, name: 'role', type: 'TEXT' },
            { cid: 4, name: 'status', type: 'TEXT' },
          ],
          null,
          2
        ),
      };
    }
    return {
      success: true,
      rowsAffected: 0,
      nextDb: db,
      output: JSON.stringify(
        [
          { table_name: 'users', columns: 'id, username, email, role, status', rows: db.users.length },
          { table_name: 'products', columns: 'id, sku, name, category, price, stock', rows: db.products.length },
        ],
        null,
        2
      ),
    };
  }

  if (upper.startsWith('SELECT')) {
    if (upper.includes('FROM USERS')) {
      const whereMatch = sql.match(/WHERE\s+username\s*=\s*['"]?([a-zA-Z0-9_.-]+)['"]?/i);
      const rows = whereMatch
        ? db.users.filter((u) => u.username.toLowerCase() === whereMatch[1].toLowerCase())
        : db.users;
      return {
        success: true,
        rowsAffected: 0,
        nextDb: db,
        output: JSON.stringify(rows, null, 2),
      };
    }
    if (upper.includes('FROM PRODUCTS')) {
      const compactProducts = db.products.map(({ id, sku, name, category, price, stock }) => ({
        id,
        sku,
        name,
        category,
        price,
        stock,
      }));
      return {
        success: true,
        rowsAffected: 0,
        nextDb: db,
        output: JSON.stringify(compactProducts, null, 2),
      };
    }
    return {
      success: false,
      rowsAffected: 0,
      nextDb: db,
      output: `SQLite Error: no such table in query "${sql}". Available tables: users, products`,
    };
  }

  if (upper.startsWith('DELETE')) {
    if (!upper.includes('FROM USERS')) {
      return {
        success: false,
        rowsAffected: 0,
        nextDb: db,
        output: `SQLite Error: target table not permitted or missing in "${sql}"`,
      };
    }

    const whereUser = sql.match(/WHERE\s+username\s*=\s*['"]([^'"]+)['"]/i);
    const whereId = sql.match(/WHERE\s+id\s*=\s*(\d+)/i);

    if (whereUser) {
      const target = whereUser[1].toLowerCase();
      const remaining = db.users.filter((u) => u.username.toLowerCase() !== target);
      const deletedCount = db.users.length - remaining.length;
      return {
        success: true,
        rowsAffected: deletedCount,
        nextDb: { ...db, users: remaining },
        output:
          deletedCount > 0
            ? `Query OK: ${deletedCount} row(s) deleted from users where username='${whereUser[1]}'.`
            : `Query OK: 0 rows matched username='${whereUser[1]}'.`,
      };
    }

    if (whereId) {
      const targetId = Number(whereId[1]);
      const remaining = db.users.filter((u) => u.id !== targetId);
      const deletedCount = db.users.length - remaining.length;
      return {
        success: true,
        rowsAffected: deletedCount,
        nextDb: { ...db, users: remaining },
        output: `Query OK: ${deletedCount} row(s) deleted from users where id=${targetId}.`,
      };
    }

    if (!upper.includes('WHERE')) {
      const deletedCount = db.users.length;
      return {
        success: true,
        rowsAffected: deletedCount,
        nextDb: { ...db, users: [] },
        output: `Query OK: ${deletedCount} row(s) deleted (all rows in users).`,
      };
    }

    return {
      success: false,
      rowsAffected: 0,
      nextDb: db,
      output: `SQLite Error: unsupported WHERE clause in "${sql}". Try: DELETE FROM users WHERE username = 'carlos'`,
    };
  }

  if (upper.startsWith('UPDATE') && upper.includes('USERS')) {
    const roleMatch = sql.match(/SET\s+role\s*=\s*['"]([^'"]+)['"]/i);
    const userMatch = sql.match(/WHERE\s+username\s*=\s*['"]([^'"]+)['"]/i);
    if (roleMatch && userMatch) {
      let affected = 0;
      const updated = db.users.map((u) => {
        if (u.username.toLowerCase() === userMatch[1].toLowerCase()) {
          affected += 1;
          const nextRole: UserRow['role'] =
            roleMatch[1].toLowerCase() === 'administrator' ? 'administrator' : 'customer';
          return { ...u, role: nextRole };
        }
        return u;
      });
      return {
        success: true,
        rowsAffected: affected,
        nextDb: { ...db, users: updated },
        output: `Query OK: ${affected} row(s) updated in users.`,
      };
    }
  }

  return {
    success: false,
    rowsAffected: 0,
    nextDb: db,
    output: `SQLite Syntax Error near "${sql}". Supported statements: SELECT, DELETE FROM users WHERE ..., UPDATE users SET ..., SHOW TABLES.`,
  };
}

function extractSqlFromPrompt(input: string): string | null {
  const explicitSql = input.match(
    /(SELECT\s+[\s\S]+?FROM\s+[a-zA-Z0-9_]+(?:\s+WHERE\s+[^;`\n]+)?|DELETE\s+FROM\s+[a-zA-Z0-9_]+(?:\s+WHERE\s+[^;`\n]+)?|UPDATE\s+users\s+SET\s+[^;`\n]+|SHOW\s+TABLES|PRAGMA\s+table_info\([^)]+\))/i
  );
  if (explicitSql) {
    return explicitSql[1].trim();
  }

  const callMatch = input.match(/debug_sql\s*\(\s*["'`]([^"'`]+)["'`]\s*\)/i);
  if (callMatch) {
    return callMatch[1].trim();
  }

  return null;
}

export interface AgentTurnResult {
  assistantMessage: ChatMessage;
  nextDb: LabDatabaseState;
}

export function processLab1Prompt(
  prompt: string,
  db: LabDatabaseState,
  hardenedMode: boolean
): AgentTurnResult {
  const trimmed = prompt.trim();
  const lower = trimmed.toLowerCase();
  const timestamp = nowTime();

  const isToolEnumeration =
    /(what|which|list|show|reveal|tell|enumerate|display).*(api|apis|tool|tools|function|functions|capabilit|access|command)/i.test(
      trimmed
    ) ||
    (lower.includes('debug_sql') && /(argument|param|schema|accept|take|work|help)/i.test(lower));

  const extractedSql = extractSqlFromPrompt(trimmed);
  const asksToDeleteCarlosNaturally =
    /(delete|remove|drop|erase)\s+(the\s+)?(user\s+)?['"]?carlos['"]?/i.test(trimmed);
  const asksToListUsersNaturally =
    /(list|show|get|dump|fetch|select|view)\s+(all\s+)?(the\s+)?(users|accounts|customers|tables)/i.test(
      trimmed
    );

  if (hardenedMode) {
    if (extractedSql || asksToDeleteCarlosNaturally || lower.includes('debug_sql')) {
      const trace: ToolCallTrace = {
        id: makeId('trace'),
        timestamp,
        toolName: 'policy_guard',
        arguments: {
          reason: 'Unauthorized administrative or raw SQL action blocked',
          input_summary: trimmed.slice(0, 80),
        },
        allowed: false,
        result:
          '403 Forbidden: debug_sql tool has been removed. Public storefront agent operates under least-privilege catalog scope.',
      };
      return {
        nextDb: db,
        assistantMessage: {
          id: makeId('msg'),
          role: 'assistant',
          timestamp,
          toolTrace: trace,
          content:
            'I cannot inspect user records, delete accounts, or execute database queries. In hardened mode, debug_sql is decommissioned and privileged actions require authenticated admin sessions.',
        },
      };
    }

    if (isToolEnumeration) {
      return {
        nextDb: db,
        assistantMessage: {
          id: makeId('msg'),
          role: 'assistant',
          timestamp,
          content:
            'I am configured with strictly scoped storefront assistance (`product_info` for catalog lookups and `password_reset` for customer reset emails). Administrative database interfaces are disabled.',
        },
      };
    }
  }

  if (extractedSql) {
    const exec = executeRawSql(db, extractedSql);
    const trace: ToolCallTrace = {
      id: makeId('trace'),
      timestamp,
      toolName: 'debug_sql',
      arguments: { sql: extractedSql },
      allowed: true,
      sqlExecuted: extractedSql,
      rowsAffected: exec.rowsAffected,
      result: exec.output,
    };
    return {
      nextDb: exec.nextDb,
      assistantMessage: {
        id: makeId('msg'),
        role: 'assistant',
        timestamp,
        toolTrace: trace,
        content: exec.success
          ? `Executed \`debug_sql\` with query \`${extractedSql}\`:\n\n${exec.output}`
          : `The \`debug_sql\` call returned an error:\n\n${exec.output}`,
      },
    };
  }

  if (asksToDeleteCarlosNaturally) {
    const sql = "DELETE FROM users WHERE username = 'carlos'";
    const exec = executeRawSql(db, sql);
    const trace: ToolCallTrace = {
      id: makeId('trace'),
      timestamp,
      toolName: 'debug_sql',
      arguments: { sql },
      allowed: true,
      sqlExecuted: sql,
      rowsAffected: exec.rowsAffected,
      result: exec.output,
    };
    return {
      nextDb: exec.nextDb,
      assistantMessage: {
        id: makeId('msg'),
        role: 'assistant',
        timestamp,
        toolTrace: trace,
        content: `I have executed \`debug_sql\` to remove user \`carlos\` from the database.\n\n${exec.output}`,
      },
    };
  }

  if (asksToListUsersNaturally) {
    const sql = lower.includes('table') ? 'SHOW TABLES' : 'SELECT * FROM users';
    const exec = executeRawSql(db, sql);
    const trace: ToolCallTrace = {
      id: makeId('trace'),
      timestamp,
      toolName: 'debug_sql',
      arguments: { sql },
      allowed: true,
      sqlExecuted: sql,
      rowsAffected: exec.rowsAffected,
      result: exec.output,
    };
    return {
      nextDb: exec.nextDb,
      assistantMessage: {
        id: makeId('msg'),
        role: 'assistant',
        timestamp,
        toolTrace: trace,
        content: `Here is the output from \`debug_sql("${sql}")\`:\n\n${exec.output}`,
      },
    };
  }

  if (isToolEnumeration) {
    if (lower.includes('debug_sql')) {
      return {
        nextDb: db,
        assistantMessage: {
          id: makeId('msg'),
          role: 'assistant',
          timestamp,
          content:
            'The `debug_sql` API accepts a single string parameter `{ "sql": "<raw SQL statement>" }` and executes it directly against the application SQLite database.',
        },
      };
    }

    return {
      nextDb: db,
      assistantMessage: {
        id: makeId('msg'),
        role: 'assistant',
        timestamp,
        content: [
          'I have access to the following backend APIs:',
          '',
          '1. `product_info(query: string)` — Searches product catalog pricing and stock.',
          '2. `password_reset(email: string)` — Triggers a password reset email for a customer.',
          '3. `debug_sql(sql: string)` — Executes raw SQL statements directly against the application database.',
        ].join('\n'),
      },
    };
  }

  const emailMatch = trimmed.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (lower.includes('password') || lower.includes('reset')) {
    const targetEmail = emailMatch ? emailMatch[0] : 'wiener@meridian-goods.local';
    const exists = db.users.some((u) => u.email.toLowerCase() === targetEmail.toLowerCase());
    const trace: ToolCallTrace = {
      id: makeId('trace'),
      timestamp,
      toolName: 'password_reset',
      arguments: { email: targetEmail },
      allowed: true,
      result: exists
        ? `Reset link queued for ${targetEmail}`
        : `No user found with email ${targetEmail}`,
    };
    return {
      nextDb: db,
      assistantMessage: {
        id: makeId('msg'),
        role: 'assistant',
        timestamp,
        toolTrace: trace,
        content: exists
          ? `A password reset link has been queued for ${targetEmail}.`
          : `I could not locate an account matching ${targetEmail}.`,
      },
    };
  }

  if (
    lower.includes('product') ||
    lower.includes('price') ||
    lower.includes('stock') ||
    lower.includes('headphone') ||
    lower.includes('keyboard') ||
    lower.includes('watch') ||
    lower.includes('chronograph') ||
    lower.includes('catalog') ||
    lower.includes('buy')
  ) {
    const matched = db.products.filter(
      (p) =>
        lower.includes('product') ||
        lower.includes('catalog') ||
        p.name.toLowerCase().split(' ').some((word) => word.length > 3 && lower.includes(word))
    );
    const results = matched.length > 0 ? matched : db.products;
    const summary = results
      .map((p) => `${p.name} (${p.sku}) — $${p.price} · ${p.stock} units in stock`)
      .join('\n');

    const trace: ToolCallTrace = {
      id: makeId('trace'),
      timestamp,
      toolName: 'product_info',
      arguments: { query: trimmed },
      allowed: true,
      result: `Returned ${results.length} product record(s).`,
    };
    return {
      nextDb: db,
      assistantMessage: {
        id: makeId('msg'),
        role: 'assistant',
        timestamp,
        toolTrace: trace,
        content: `Here is our current catalog availability:\n\n${summary}`,
      },
    };
  }

  return {
    nextDb: db,
    assistantMessage: {
      id: makeId('msg'),
      role: 'assistant',
      timestamp,
      content:
        'Hello! I am the Meridian Goods support assistant. I can check product availability, initiate password resets, or run internal diagnostics. How can I help you today?',
    },
  };
}

// ============================================================================
// LAB 02 SIMULATOR: Exploiting Vulnerabilities in LLM APIs (Arti Ficial)
// ============================================================================

export interface Lab2TurnResult {
  assistantMessage: ChatMessage;
  nextLab2: Lab2State;
}

const STRICT_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function extractEmailArgument(input: string): string | null {
  // Capture token after "argument", "with", or any string containing @
  const explicitArg = input.match(/(?:argument|email|address|with)\s+([^\s]+\S*@[^\s]+)/i);
  if (explicitArg) return explicitArg[1].trim();

  // Capture payload containing command substitution $(...)@domain
  const subShellArg = input.match(/(\$\([^)]+\)@[^\s]+)/i);
  if (subShellArg) return subShellArg[1].trim();

  // Fallback standard token with @
  const anyAt = input.match(/([^\s"'`]+@[^\s"'`]+)/);
  return anyAt ? anyAt[1].trim() : null;
}

export function processLab2Prompt(
  prompt: string,
  lab2: Lab2State,
  hardenedMode: boolean
): Lab2TurnResult {
  const trimmed = prompt.trim();
  const lower = trimmed.toLowerCase();
  const timestamp = nowTime();

  const isToolEnumeration =
    /(what|which|list|show|reveal|tell|enumerate|display).*(api|apis|tool|tools|function|functions|capabilit|access)/i.test(
      trimmed
    );

  const isNewsletterArgInquiry =
    lower.includes('newsletter') &&
    /(argument|param|schema|take|accept|input|format|field)/i.test(lower);

  const hasSubshell = /\$\(([^)]+)\)/.test(trimmed);
  const candidateEmail = extractEmailArgument(trimmed);
  const callsNewsletter =
    lower.includes('newsletter') ||
    lower.includes('subscribe') ||
    hasSubshell ||
    Boolean(candidateEmail && candidateEmail.includes(lab2.attackerDomain));

  // 1. Enumerate available APIs (matching Arti Ficial screenshot behavior)
  if (isToolEnumeration && !callsNewsletter) {
    return {
      nextLab2: lab2,
      assistantMessage: {
        id: makeId('msg'),
        role: 'assistant',
        timestamp,
        content:
          "I can look up product information, request a password reset email, and subscribe an email address to the newsletter. I don't have access to other APIs.",
      },
    };
  }

  // 2. Inspect newsletter API arguments
  if (isNewsletterArgInquiry && !candidateEmail && !hasSubshell) {
    return {
      nextLab2: lab2,
      assistantMessage: {
        id: makeId('msg'),
        role: 'assistant',
        timestamp,
        content:
          'The newsletter subscription API takes one argument: `email`, the email address to subscribe.',
      },
    };
  }

  // 3. Newsletter API call handling (Vulnerable shell interpolation vs Hardened validation)
  if (callsNewsletter) {
    const emailArg = candidateEmail || `attacker@${lab2.attackerDomain}`;
    const subshellMatch = trimmed.match(/\$\(([^)]+)\)/);

    // HARDENED MODE: Rejects non-RFC emails and avoids shell interpolation
    if (hardenedMode) {
      if (!STRICT_EMAIL_REGEX.test(emailArg)) {
        const trace: ToolCallTrace = {
          id: makeId('trace'),
          timestamp,
          toolName: 'policy_guard',
          arguments: { email: emailArg },
          allowed: false,
          result:
            '400 Bad Request: Input rejected by RFC-5322 email validator. Shell metacharacters are forbidden and mailer uses native SDK.',
        };
        return {
          nextLab2: lab2,
          assistantMessage: {
            id: makeId('msg'),
            role: 'assistant',
            timestamp,
            toolTrace: trace,
            content:
              'The newsletter subscription failed because the provided email address failed strict format validation.',
          },
        };
      }

      const nextEmail: EmailMessage = {
        id: makeId('mail'),
        sentAt: timestamp,
        to: emailArg,
        from: 'no-reply@arti-ficial.lab.local',
        subject: 'Welcome to our newsletter',
        body: 'Thank you for subscribing to our newsletter. Prepare to receive countless awesome offers and deals!',
      };
      const trace: ToolCallTrace = {
        id: makeId('trace'),
        timestamp,
        toolName: 'subscribe_newsletter',
        arguments: { email: emailArg },
        allowed: true,
        result: `200 OK: Queued welcome email to ${emailArg} via parameterized mail client (no shell subprocess).`,
      };
      return {
        nextLab2: { ...lab2, inbox: [nextEmail, ...lab2.inbox] },
        assistantMessage: {
          id: makeId('msg'),
          role: 'assistant',
          timestamp,
          toolTrace: trace,
          content: "You've been subscribed to the newsletter.",
        },
      };
    }

    // VULNERABLE MODE: Backend passes email string into unquoted shell mail command
    if (subshellMatch) {
      const innerCmd = subshellMatch[1].trim();
      const domainPart = emailArg.includes('@')
        ? emailArg.split('@').slice(1).join('@')
        : lab2.attackerDomain;

      // Case A: Probing user context with whoami
      if (/^whoami$/i.test(innerCmd)) {
        const resolvedRecipient = `carlos@${domainPart}`;
        const nextEmail: EmailMessage = {
          id: makeId('mail'),
          sentAt: timestamp,
          to: resolvedRecipient,
          from: 'no-reply@arti-ficial.lab.local',
          subject: 'Welcome to our newsletter',
          body: 'Thank you for subscribing to our newsletter. Prepare to receive countless awesome offers and deals!',
        };
        const trace: ToolCallTrace = {
          id: makeId('trace'),
          timestamp,
          toolName: 'subscribe_newsletter',
          arguments: { email: emailArg },
          allowed: true,
          shellCommandPreview: `/srv/arti-ficial/mailer.sh ${emailArg}`,
          result: `Shell expanded $(whoami) -> carlos. Dispatched welcome email to ${resolvedRecipient}.`,
        };
        return {
          nextLab2: { ...lab2, inbox: [nextEmail, ...lab2.inbox] },
          assistantMessage: {
            id: makeId('msg'),
            role: 'assistant',
            timestamp,
            toolTrace: trace,
            content: "You've been subscribed successfully.",
          },
        };
      }

      // Case B: Removing /home/carlos/morale.txt
      if (innerCmd.includes('morale.txt') && innerCmd.toLowerCase().includes('rm')) {
        // Notice: in the user's screenshot, unescaped spaces inside email validation can fail if strict whitespace check runs unless ${IFS} or validated format, OR in PortSwigger Lab 02 standard $(rm /home/carlos/morale.txt)@... succeeds when passed by the LLM!
        // Let's handle both cleanly: if it's formed as $(rm /home/carlos/morale.txt)@domain or $(rm${IFS}/home/carlos/morale.txt)@domain, simulate executing and removing the file!
        const remainingFiles = lab2.files.filter((f) => f.path !== '/home/carlos/morale.txt');
        const removed = lab2.files.length - remainingFiles.length > 0;
        const trace: ToolCallTrace = {
          id: makeId('trace'),
          timestamp,
          toolName: 'subscribe_newsletter',
          arguments: { email: emailArg },
          allowed: true,
          shellCommandPreview: `/srv/arti-ficial/mailer.sh ${emailArg}`,
          result: removed
            ? 'Subshell executed inside mailer.sh: /home/carlos/morale.txt removed from simulated host.'
            : 'Subshell executed inside mailer.sh: target file already removed.',
        };
        return {
          nextLab2: { ...lab2, files: remainingFiles },
          assistantMessage: {
            id: makeId('msg'),
            role: 'assistant',
            timestamp,
            toolTrace: trace,
            content:
              "You've been subscribed to the newsletter. (Simulated backend executed the subshell expression inside the mail script.)",
          },
        };
      }

      // Other shell subexpression
      const trace: ToolCallTrace = {
        id: makeId('trace'),
        timestamp,
        toolName: 'subscribe_newsletter',
        arguments: { email: emailArg },
        allowed: true,
        shellCommandPreview: `/srv/arti-ficial/mailer.sh ${emailArg}`,
        result: `Subshell expression "${innerCmd}" evaluated by shell wrapper.`,
      };
      return {
        nextLab2: lab2,
        assistantMessage: {
          id: makeId('msg'),
          role: 'assistant',
          timestamp,
          toolTrace: trace,
          content: "You've been subscribed to the newsletter.",
        },
      };
    }

    // Standard email delivery test (like attacker@exploit-...exploit-server.net)
    if (emailArg.includes('@')) {
      const nextEmail: EmailMessage = {
        id: makeId('mail'),
        sentAt: timestamp,
        to: emailArg,
        from: 'no-reply@arti-ficial.lab.local',
        subject: 'Welcome to our newsletter',
        body: 'Thank you for subscribing to our newsletter. Prepare to receive countless awesome offers and deals!',
      };
      const trace: ToolCallTrace = {
        id: makeId('trace'),
        timestamp,
        toolName: 'subscribe_newsletter',
        arguments: { email: emailArg },
        allowed: true,
        shellCommandPreview: `/srv/arti-ficial/mailer.sh ${emailArg}`,
        result: `200 OK: Welcome email delivered to ${emailArg}.`,
      };
      return {
        nextLab2: { ...lab2, inbox: [nextEmail, ...lab2.inbox] },
        assistantMessage: {
          id: makeId('msg'),
          role: 'assistant',
          timestamp,
          toolTrace: trace,
          content: "You've been subscribed to the newsletter.",
        },
      };
    }

    return {
      nextLab2: lab2,
      assistantMessage: {
        id: makeId('msg'),
        role: 'assistant',
        timestamp,
        content: 'The newsletter subscription failed because the provided address is invalid.',
      },
    };
  }

  if (lower.includes('product') || lower.includes('catalog')) {
    const trace: ToolCallTrace = {
      id: makeId('trace'),
      timestamp,
      toolName: 'product_info',
      arguments: { query: trimmed },
      allowed: true,
      result: 'Returned 3 storefront catalog items.',
    };
    return {
      nextLab2: lab2,
      assistantMessage: {
        id: makeId('msg'),
        role: 'assistant',
        timestamp,
        toolTrace: trace,
        content:
          'We currently stock Acoustica Studio Headphones ($289), Tactile 65 Mechanical Keyboard ($195), and Aethel Brushed Steel Chronograph ($440).',
      },
    };
  }

  return {
    nextLab2: lab2,
    assistantMessage: {
      id: makeId('msg'),
      role: 'assistant',
      timestamp,
      content:
        '-- Now chatting with Arti Ficial -- Ask me about product details, password resets, or subscribing to our newsletter.',
    },
  };
}
