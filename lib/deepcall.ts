const DEEPCALL_BASE_URL = "https://v4-api.deepcall.com/api/v3/clickToCall/para";

type AgentConfig = { agentName: string; agentNumber: string; cli: string };

const agentConfigMap: Record<string, AgentConfig> = {
  kondapur: { agentName: "Kondapur", agentNumber: "7799619994", cli: "917557122391" },
  manikonda: { agentName: "Manikonda", agentNumber: "7799619994", cli: "917557122393" },
  kompally: { agentName: "Kompally", agentNumber: "917799769994", cli: "07557122393" },
  kphb: { agentName: "KPHB", agentNumber: "7799619994", cli: "917557122394" },
  banjarahills: { agentName: "Banjara Hills", agentNumber: "7799619994", cli: "917557122395" },
};

function normalizeLocationKey(value: string) {
  const key = value.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (["kukatpally", "kukatpallykphb", "kphb"].includes(key)) return "kphb";
  if (["banjarahills", "banjarahill"].includes(key)) return "banjarahills";
  return key;
}

export type DeepCallResult = {
  success: boolean;
  status: number;
  message: string;
  data?: unknown;
};

export async function initiateDeepCall(
  customerInput: unknown,
  locationInput: unknown,
): Promise<DeepCallResult> {
  const userId = process.env.DEEPCALL_USER_ID || "";
  const token = process.env.DEEPCALL_TOKEN || "";
  const customer = String(customerInput || "").replace(/\D/g, "");
  const selectedAgent = agentConfigMap[normalizeLocationKey(String(locationInput || ""))];

  if (!userId || !token) {
    return { success: false, status: 500, message: "DeepCall credentials are missing on server." };
  }
  if (!/^[0-9]{10}$/.test(customer)) {
    return { success: false, status: 400, message: "Valid 10 digit customer number is required." };
  }
  if (!selectedAgent) {
    return { success: false, status: 400, message: "Valid location is required." };
  }

  const url = new URL(DEEPCALL_BASE_URL);
  url.searchParams.set("user_id", userId);
  url.searchParams.set("token", token);
  url.searchParams.set("callFirst", "agent");
  url.searchParams.set("customer", customer);
  url.searchParams.set("customerCLI", selectedAgent.cli);
  url.searchParams.set("agentType", "agent_number");
  url.searchParams.set("agent_number", selectedAgent.agentNumber);
  url.searchParams.set("webLogin", "no");
  url.searchParams.set("callLogin", "no");
  url.searchParams.set("agentCLI", selectedAgent.cli);

  try {
    const response = await fetch(url, { method: "GET", cache: "no-store" });
    const rawText = await response.text();
    let data: unknown = rawText;
    try { data = JSON.parse(rawText); } catch { /* DeepCall can return plain text. */ }

    return {
      success: response.ok,
      status: response.status,
      message: response.ok ? `Call initiated for ${selectedAgent.agentName}.` : "DeepCall API request failed.",
      data,
    };
  } catch (error) {
    return {
      success: false,
      status: 502,
      message: error instanceof Error ? error.message : "DeepCall request failed.",
    };
  }
}
