// REF Exchange Contract ABI Type Definitions

// Types for method parameters and return values
export type AccountId = string;
export type ValidAccountId = string;
export type U128 = string;
export type U64 = string;
export type U256 = string;

export type RunningState = "Running" | "Paused";

export interface SwapAction {
  pool_id: number;
  token_in: AccountId;
  token_out: AccountId;
  amount_in?: U128;
  min_amount_out: U128;
}

export interface SwapByOutputAction {
  pool_id: number;
  token_in: AccountId;
  token_out: AccountId;
  amount_out?: U128;
  max_amount_in?: U128;
}

export interface Action {
  Swap?: SwapAction;
  SwapByOutput?: SwapByOutputAction;
}

export interface ActionResult {
  Amount?: U128;
}

export interface ContractMetadata {
  version: string;
  owner: AccountId;
  boost_farm_id: AccountId;
  burrowland_id: AccountId;
  guardians: AccountId[];
  pool_count: U64;
  state: RunningState;
  admin_fee_bps: number;
  cumulative_info_record_interval_sec: number;
  wnear_id?: AccountId;
  auto_whitelisted_postfix: string[];
}

export interface PoolInfo {
  pool_kind: string;
  token_account_ids: AccountId[];
  amounts: U128[];
  total_fee: number;
  shares_total_supply: U128;
  amp: U64;
}

export interface PoolDetailInfo {
  SimplePoolInfo?: SimplePoolInfo;
  StablePoolInfo?: StablePoolInfo;
  RatedPoolInfo?: RatedPoolInfo;
  DegenPoolInfo?: DegenPoolInfo;
}

export interface SimplePoolInfo {
  token_account_ids: AccountId[];
  amounts: U128[];
  total_fee: number;
  shares_total_supply: U128;
}

export interface StablePoolInfo {
  token_account_ids: AccountId[];
  amounts: U128[];
  total_fee: number;
  shares_total_supply: U128;
  amp: U64;
  decimals: number[];
}

export interface RatedPoolInfo {
  token_account_ids: AccountId[];
  amounts: U128[];
  total_fee: number;
  shares_total_supply: U128;
  amp: U64;
  decimals: number[];
}

export interface DegenPoolInfo {
  token_account_ids: AccountId[];
  amounts: U128[];
  total_fee: number;
  shares_total_supply: U128;
  amp: U64;
  decimals: number[];
}

export interface SwapVolumeU256View {
  input: U256;
  output: U256;
}

export interface RefStorageState {
  deposit: U128;
  usage: U128;
}

export interface AccountBaseInfo {
  amounts: Map<AccountId, U128>;
}

export interface ShadowRecordInfo {
  amount: U128;
  lock_shares: U128;
}

export interface RatedTokenInfo {
  rate_type: string;
  rate_price: U128;
  last_update_ts: U64;
  is_valid: boolean;
  extra_info?: string;
}

export interface DegenTokenInfo {
  degen_type: string;
  degen_price: U128;
  last_update_ts: U64;
  is_price_valid: boolean;
  price_identifier?: string;
  decimals?: number;
}

export interface DegenOracleConfig {
  degen_type: string;
  token_id: AccountId;
}

export interface VPoolLimitInfo {
  degen_pool_limit_info?: DegenPoolLimitInfo;
}

export interface DegenPoolLimitInfo {
  tvl_limit: U128;
}

export interface AddLiquidityPrediction {
  need_amounts: U128[];
  mint_shares: U128;
}

// Main REF Exchange Contract Interface
// Storage balance interface missing from the original - adding it here
export interface StorageBalance {
  total: string;
  available: string;
}

// Promise interface missing from the original - adding it here
export interface Promise {
  // Placeholder for Promise type
}

// =========================================
// ========== rhea_ref_exchange_abi_interface ==========
export interface rhea_ref_exchange_abi_interface {
  // Change methods (payable)
  new: (owner_id: ValidAccountId, boost_farm_id: ValidAccountId, burrowland_id: ValidAccountId, exchange_fee: number, referral_fee: number) => void;
  add_simple_pool: (tokens: ValidAccountId[], fee: number) => U64;
  add_stable_swap_pool: (tokens: ValidAccountId[], decimals: number[], fee: number, amp_factor: U64) => U64;
  add_rated_swap_pool: (tokens: ValidAccountId[], decimals: number[], fee: number, amp_factor: U64) => U64;
  add_degen_swap_pool: (tokens: ValidAccountId[], decimals: number[], fee: number, amp_factor: U64) => U64;
  execute_actions_in_va: (use_tokens: Map<AccountId, U128>, actions: Action[], referral_id?: ValidAccountId, skip_degen_price_sync?: boolean) => Map<AccountId, U128>;
  execute_actions: (actions: Action[], referral_id?: ValidAccountId, skip_degen_price_sync?: boolean) => ActionResult;
  swap: (actions: SwapAction[], referral_id?: ValidAccountId, skip_degen_price_sync?: boolean) => U128;
  swap_by_output: (actions: SwapByOutputAction[], referral_id?: ValidAccountId, skip_degen_price_sync?: boolean) => U128;
  add_liquidity: (pool_id: U64, amounts: U128[], min_amounts?: U128[]) => U128;
  add_stable_liquidity: (pool_id: U64, amounts: U128[], min_shares: U128) => U128;
  remove_liquidity: (pool_id: U64, shares: U128, min_amounts: U128[]) => U128[];
  remove_liquidity_by_tokens: (pool_id: U64, amounts: U128[], max_burn_shares: U128) => U128;
  update_token_rate: (token_id: ValidAccountId) => any; // Returns PromiseOrValue<bool>
  update_degen_token_price: (token_id: ValidAccountId) => void;
  
  // Owner methods (payable)
  set_owner: (owner_id: ValidAccountId) => void;
  retrieve_unmanaged_token: (token_id: ValidAccountId, amount: U128) => any; // Returns Promise
  extend_guardians: (guardians: ValidAccountId[]) => void;
  remove_guardians: (guardians: ValidAccountId[]) => void;
  extend_auto_whitelisted_postfix: (postfixes: string[]) => void;
  remove_auto_whitelisted_postfix: (postfixes: string[]) => void;
  modify_boost_farm_id: (boost_farm_id: AccountId) => void;
  modify_burrowland_id: (burrowland_id: AccountId) => void;
  modify_wnear_id: (wnear_id: AccountId) => void;
  change_state: (state: RunningState) => void;
  extend_whitelisted_tokens: (tokens: ValidAccountId[]) => void;
  remove_whitelisted_tokens: (tokens: ValidAccountId[]) => void;
  extend_frozenlist_tokens: (tokens: ValidAccountId[]) => void;
  remove_frozenlist_tokens: (tokens: ValidAccountId[]) => void;
  insert_referral: (referral_id: ValidAccountId, fee_bps: number) => void;
  update_referral: (referral_id: ValidAccountId, fee_bps: number) => void;
  remove_referral: (referral_id: ValidAccountId) => void;
  modify_admin_fee: (admin_fee_bps: number) => void;
  modify_total_fee: (pool_id: U64, total_fee: number) => void;
  remove_exchange_fee_liquidity: (pool_id: U64, shares: U128, min_amounts: U128[]) => void;
  withdraw_owner_token: (token_id: ValidAccountId, amount: U128, skip_unwrap_near?: boolean) => any; // Returns Promise
  
  // Storage management (payable)
  storage_deposit: (account_id?: ValidAccountId, registration_only?: boolean) => StorageBalance;
  storage_withdraw: (amount?: U128) => StorageBalance;
  storage_unregister: (force?: boolean) => boolean;
  
  // Client echo limit methods (payable)
  extend_client_echo_token_id_whitelist: (token_ids: string[]) => void;
  remove_client_echo_token_id_whitelist: (token_ids: string[]) => void;
  extend_client_echo_sender_id_whitelist: (sender_ids: string[]) => void;
  remove_client_echo_sender_id_whitelist: (sender_ids: string[]) => void;
  extend_secure_sender_whitelist: (sender_ids: string[]) => void;
  remove_secure_sender_whitelist: (sender_ids: string[]) => void;
  
  // Donation methods (payable)
  donation_share: (pool_id: U64, amount?: U128, unregister?: boolean) => void;
  donation_token: (token_id: ValidAccountId, amount?: U128, unregister?: boolean) => void;
  
  // Lostfound methods (payable)
  claim_lostfound: (token_id: ValidAccountId) => any; // Returns Promise

  // View methods
  metadata: () => ContractMetadata;
  get_guardians: () => AccountId[];
  version: () => string;
  get_number_of_pools: () => U64;
  get_pools: (from_index: U64, limit: U64) => PoolInfo[];
  get_pool: (pool_id: U64) => PoolInfo;
  get_pool_by_ids: (pool_ids: U64[]) => PoolInfo[];
  get_pool_detail_infos: (from_index: U64, limit: U64) => PoolDetailInfo[];
  get_pool_detail_info: (pool_id: U64) => PoolDetailInfo;
  get_pool_detail_info_by_ids: (pool_ids: U64[]) => PoolDetailInfo[];
  get_stable_pool: (pool_id: U64) => StablePoolInfo;
  get_rated_pool: (pool_id: U64) => RatedPoolInfo;
  get_degen_pool: (pool_id: U64) => DegenPoolInfo;
  get_pool_fee: (pool_id: U64) => number;
  get_pool_volumes: (pool_id: U64) => SwapVolumeU256View[];
  get_pool_volumes_by_ids: (pool_ids: U64[]) => SwapVolumeU256View[][];
  list_pool_volumes: (from_index: U64, limit: U64) => SwapVolumeU256View[][];
  get_pool_share_price: (pool_id: U64) => U128;
  get_pool_shares: (pool_id: U64, account_id: ValidAccountId) => U128;
  get_pool_shares_batch: (pool_ids: U64[], account_id: ValidAccountId) => U128[];
  get_pool_total_shares: (pool_id: U64) => U128;
  get_deposits: (account_id: ValidAccountId) => Map<AccountId, U128>;
  get_tokens_paged: (account_id: ValidAccountId, from_index?: U64, limit?: U64) => Map<AccountId, U128>;
  get_account_basic_info: (account_id: AccountId) => AccountBaseInfo | null;
  get_shadow_records: (account_id: ValidAccountId) => Map<U64, ShadowRecordInfo>;
  get_deposit: (account_id: ValidAccountId, token_id: ValidAccountId) => U128;
  get_return: (pool_id: U64, token_in: AccountId, amount_in: U128, token_out: AccountId) => U128;
  get_return_by_output: (pool_id: U64, token_in: AccountId, token_out: AccountId, amount_out: U128) => U128;
  list_referrals: (from_index?: U64, limit?: U64) => Map<AccountId, number>;
  get_frozenlist_tokens: () => AccountId[];
  get_whitelisted_tokens: () => AccountId[];
  get_user_whitelisted_tokens: (account_id: ValidAccountId) => AccountId[];
  get_user_storage_state: (account_id: ValidAccountId) => RefStorageState | null;
  predict_add_simple_liquidity: (pool_id: U64, amounts: U128[]) => AddLiquidityPrediction;
  predict_add_stable_liquidity: (pool_id: U64, amounts: U128[], min_shares: U128) => AddLiquidityPrediction;
  predict_remove_liquidity: (pool_id: U64, shares: U128) => U128[];
  predict_remove_liquidity_by_tokens: (pool_id: U64, amounts: U128[]) => U128[];
  list_rated_tokens: () => Map<string, RatedTokenInfo>;
  batch_get_degen_tokens: (token_ids: ValidAccountId[]) => Map<string, DegenTokenInfo | null>;
  list_degen_tokens: () => Map<string, DegenTokenInfo>;
  list_degen_oracle_configs: () => Map<string, DegenOracleConfig>;
  predict_add_rated_liquidity: (pool_id: U64, amounts: U128[], min_shares: U128) => AddLiquidityPrediction;
  predict_add_degen_liquidity: (pool_id: U64, amounts: U128[], min_shares: U128) => AddLiquidityPrediction;
  predict_remove_rated_liquidity_by_tokens: (pool_id: U64, amounts: U128[]) => U128[];
  predict_remove_degen_liquidity_by_tokens: (pool_id: U64, amounts: U128[]) => U128[];
  get_rated_return: (pool_id: U64, token_in: AccountId, amount_in: U128, token_out: AccountId) => U128;
  get_degen_return: (pool_id: U64, token_in: AccountId, amount_in: U128, token_out: AccountId) => U128;
  predict_swap_actions: (actions: SwapAction[]) => U128;
  batch_predict_swap_actions: (actions: SwapAction[]) => U128[];
  predict_hot_zap: (pool_id: U64, amounts: U128[], share: U128) => U128[];
  get_degen_pool_tvl: (pool_id: U64) => U128;
  get_pool_limit_by_pool_id: (pool_id: U64) => VPoolLimitInfo | null;
  get_pool_limit_paged: (from_index?: U64, limit?: U64) => Map<U64, VPoolLimitInfo>;
  batch_views: (requests: any[]) => any[]; // This is a complex method with dynamic return types
  
  // Additional view methods
  get_client_echo_token_id_whitelist: () => string[];
  get_client_echo_sender_id_whitelist: () => string[];
  get_secure_sender_whitelist: () => string[];
}