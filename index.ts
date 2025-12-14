import type { Contract, FinalExecutionOutcome } from "near-kit"
import type {
  AccountId,
  ValidAccountId,
  U128,
  U64,
  U256,
  RunningState,
  Action,
  ActionResult,
  SwapAction,
  SwapByOutputAction,
  ContractMetadata,
  PoolInfo,
  PoolDetailInfo,
  StablePoolInfo,
  RatedPoolInfo,
  DegenPoolInfo,
  SwapVolumeU256View,
  RefStorageState,
  AccountBaseInfo,
  ShadowRecordInfo,
  RatedTokenInfo,
  DegenTokenInfo,
  DegenOracleConfig,
  VPoolLimitInfo,
  AddLiquidityPrediction,
  StorageBalance
} from "./ref_exchange_abi"

// REF Exchange Contract Type Definition
export type refExchangeContractType = Contract<{
  view: {
    // View methods from the ABI
    metadata: () => Promise<ContractMetadata>
    get_guardians: () => Promise<AccountId[]>
    version: () => Promise<string>
    get_number_of_pools: () => Promise<U64>
    get_pools: (args: { from_index: U64, limit: U64 }) => Promise<PoolInfo[]>
    get_pool: (args: { pool_id: U64 }) => Promise<PoolInfo>
    get_pool_by_ids: (args: { pool_ids: U64[] }) => Promise<PoolInfo[]>
    get_pool_detail_infos: (args: { from_index: U64, limit: U64 }) => Promise<PoolDetailInfo[]>
    get_pool_detail_info: (args: { pool_id: U64 }) => Promise<PoolDetailInfo>
    get_pool_detail_info_by_ids: (args: { pool_ids: U64[] }) => Promise<PoolDetailInfo[]>
    get_stable_pool: (args: { pool_id: U64 }) => Promise<StablePoolInfo>
    get_rated_pool: (args: { pool_id: U64 }) => Promise<RatedPoolInfo>
    get_degen_pool: (args: { pool_id: U64 }) => Promise<DegenPoolInfo>
    get_pool_fee: (args: { pool_id: U64 }) => Promise<number>
    get_pool_volumes: (args: { pool_id: U64 }) => Promise<SwapVolumeU256View[]>
    get_pool_volumes_by_ids: (args: { pool_ids: U64[] }) => Promise<SwapVolumeU256View[][]>
    list_pool_volumes: (args: { from_index: U64, limit: U64 }) => Promise<SwapVolumeU256View[][]>
    get_pool_share_price: (args: { pool_id: U64 }) => Promise<U128>
    get_pool_shares: (args: { pool_id: U64, account_id: ValidAccountId }) => Promise<U128>
    get_pool_shares_batch: (args: { pool_ids: U64[], account_id: ValidAccountId }) => Promise<U128[]>
    get_pool_total_shares: (args: { pool_id: U64 }) => Promise<U128>
    get_deposits: (args: { account_id: ValidAccountId }) => Promise<Map<AccountId, U128>>
    get_tokens_paged: (args: { account_id: ValidAccountId, from_index?: U64, limit?: U64 }) => Promise<Map<AccountId, U128>>
    get_account_basic_info: (args: { account_id: AccountId }) => Promise<AccountBaseInfo | null>
    get_shadow_records: (args: { account_id: ValidAccountId }) => Promise<Map<U64, ShadowRecordInfo>>
    get_deposit: (args: { account_id: ValidAccountId, token_id: AccountId }) => Promise<U128>
    get_return: (args: { pool_id: U64, token_in: AccountId, amount_in: U128, token_out: AccountId }) => Promise<U128>
    get_return_by_output: (args: { pool_id: U64, token_in: AccountId, token_out: AccountId, amount_out: U128 }) => Promise<U128>
    list_referrals: (args: { from_index?: U64, limit?: U64 }) => Promise<Map<AccountId, number>>
    get_frozenlist_tokens: () => Promise<AccountId[]>
    get_whitelisted_tokens: () => Promise<AccountId[]>
    get_user_whitelisted_tokens: (args: { account_id: ValidAccountId }) => Promise<AccountId[]>
    get_user_storage_state: (args: { account_id: ValidAccountId }) => Promise<RefStorageState | null>
    predict_add_simple_liquidity: (args: { pool_id: U64, amounts: U128[] }) => Promise<AddLiquidityPrediction>
    predict_add_stable_liquidity: (args: { pool_id: U64, amounts: U128[], min_shares: U128 }) => Promise<AddLiquidityPrediction>
    predict_remove_liquidity: (args: { pool_id: U64, shares: U128 }) => Promise<U128[]>
    predict_remove_liquidity_by_tokens: (args: { pool_id: U64, amounts: U128[] }) => Promise<U128[]>
    list_rated_tokens: () => Promise<Map<string, RatedTokenInfo>>
    batch_get_degen_tokens: (args: { token_ids: ValidAccountId[] }) => Promise<Map<string, DegenTokenInfo | null>>
    list_degen_tokens: () => Promise<Map<string, DegenTokenInfo>>
    list_degen_oracle_configs: () => Promise<Map<string, DegenOracleConfig>>
    predict_add_rated_liquidity: (args: { pool_id: U64, amounts: U128[], min_shares: U128 }) => Promise<AddLiquidityPrediction>
    predict_add_degen_liquidity: (args: { pool_id: U64, amounts: U128[], min_shares: U128 }) => Promise<AddLiquidityPrediction>
    predict_remove_rated_liquidity_by_tokens: (args: { pool_id: U64, amounts: U128[] }) => Promise<U128[]>
    predict_remove_degen_liquidity_by_tokens: (args: { pool_id: U64, amounts: U128[] }) => Promise<U128[]>
    get_rated_return: (args: { pool_id: U64, token_in: AccountId, amount_in: U128, token_out: AccountId }) => Promise<U128>
    get_degen_return: (args: { pool_id: U64, token_in: AccountId, amount_in: U128, token_out: AccountId }) => Promise<U128>
    predict_swap_actions: (args: { actions: SwapAction[] }) => Promise<U128>
    batch_predict_swap_actions: (args: { actions: SwapAction[] }) => Promise<U128[]>
    predict_hot_zap: (args: { pool_id: U64, amounts: U128[], share: U128 }) => Promise<U128[]>
    get_degen_pool_tvl: (args: { pool_id: U64 }) => Promise<U128>
    get_pool_limit_by_pool_id: (args: { pool_id: U64 }) => Promise<VPoolLimitInfo | null>
    get_pool_limit_paged: (args: { from_index?: U64, limit?: U64 }) => Promise<Map<U64, VPoolLimitInfo>>
    batch_views: (args: { requests: any[] }) => Promise<any[]> // This is a complex method with dynamic return types
    get_client_echo_token_id_whitelist: () => Promise<string[]>
    get_client_echo_sender_id_whitelist: () => Promise<string[]>
    get_secure_sender_whitelist: () => Promise<string[]>
  },
  call: {
    // Change methods (payable) from the ABI
    new: (args: { owner_id: ValidAccountId, boost_farm_id: ValidAccountId, burrowland_id: ValidAccountId, exchange_fee: number, referral_fee: number }) => Promise<FinalExecutionOutcome>
    add_simple_pool: (args: { tokens: ValidAccountId[], fee: number }) => Promise<FinalExecutionOutcome>
    add_stable_swap_pool: (args: { tokens: ValidAccountId[], decimals: number[], fee: number, amp_factor: U64 }) => Promise<FinalExecutionOutcome>
    add_rated_swap_pool: (args: { tokens: ValidAccountId[], decimals: number[], fee: number, amp_factor: U64 }) => Promise<FinalExecutionOutcome>
    add_degen_swap_pool: (args: { tokens: ValidAccountId[], decimals: number[], fee: number, amp_factor: U64 }) => Promise<FinalExecutionOutcome>
    execute_actions_in_va: (args: { use_tokens: Map<AccountId, U128>, actions: Action[], referral_id?: ValidAccountId, skip_degen_price_sync?: boolean }) => Promise<FinalExecutionOutcome>
    execute_actions: (args: { actions: Action[], referral_id?: ValidAccountId, skip_degen_price_sync?: boolean }) => Promise<FinalExecutionOutcome>
    swap: (args: { actions: SwapAction[], referral_id?: ValidAccountId, skip_degen_price_sync?: boolean }) => Promise<FinalExecutionOutcome>
    swap_by_output: (args: { actions: SwapByOutputAction[], referral_id?: ValidAccountId, skip_degen_price_sync?: boolean }) => Promise<FinalExecutionOutcome>
    add_liquidity: (args: { pool_id: U64, amounts: U128[], min_amounts?: U128[] }) => Promise<FinalExecutionOutcome>
    add_stable_liquidity: (args: { pool_id: U64, amounts: U128[], min_shares: U128 }) => Promise<FinalExecutionOutcome>
    remove_liquidity: (args: { pool_id: U64, shares: U128, min_amounts: U128[] }) => Promise<FinalExecutionOutcome>
    remove_liquidity_by_tokens: (args: { pool_id: U64, amounts: U128[], max_burn_shares: U128 }) => Promise<FinalExecutionOutcome>
    update_token_rate: (args: { token_id: ValidAccountId }) => Promise<FinalExecutionOutcome>
    update_degen_token_price: (args: { token_id: ValidAccountId }) => Promise<FinalExecutionOutcome>

    // Owner methods (payable)
    set_owner: (args: { owner_id: ValidAccountId }) => Promise<FinalExecutionOutcome>
    retrieve_unmanaged_token: (args: { token_id: ValidAccountId, amount: U128 }) => Promise<FinalExecutionOutcome>
    extend_guardians: (args: { guardians: ValidAccountId[] }) => Promise<FinalExecutionOutcome>
    remove_guardians: (args: { guardians: ValidAccountId[] }) => Promise<FinalExecutionOutcome>
    extend_auto_whitelisted_postfix: (args: { postfixes: string[] }) => Promise<FinalExecutionOutcome>
    remove_auto_whitelisted_postfix: (args: { postfixes: string[] }) => Promise<FinalExecutionOutcome>
    modify_boost_farm_id: (args: { boost_farm_id: AccountId }) => Promise<FinalExecutionOutcome>
    modify_burrowland_id: (args: { burrowland_id: AccountId }) => Promise<FinalExecutionOutcome>
    modify_wnear_id: (args: { wnear_id: AccountId }) => Promise<FinalExecutionOutcome>
    change_state: (args: { state: RunningState }) => Promise<FinalExecutionOutcome>
    extend_whitelisted_tokens: (args: { tokens: ValidAccountId[] }) => Promise<FinalExecutionOutcome>
    remove_whitelisted_tokens: (args: { tokens: ValidAccountId[] }) => Promise<FinalExecutionOutcome>
    extend_frozenlist_tokens: (args: { tokens: ValidAccountId[] }) => Promise<FinalExecutionOutcome>
    remove_frozenlist_tokens: (args: { tokens: ValidAccountId[] }) => Promise<FinalExecutionOutcome>
    insert_referral: (args: { referral_id: ValidAccountId, fee_bps: number }) => Promise<FinalExecutionOutcome>
    update_referral: (args: { referral_id: ValidAccountId, fee_bps: number }) => Promise<FinalExecutionOutcome>
    remove_referral: (args: { referral_id: ValidAccountId }) => Promise<FinalExecutionOutcome>
    modify_admin_fee: (args: { admin_fee_bps: number }) => Promise<FinalExecutionOutcome>
    modify_total_fee: (args: { pool_id: U64, total_fee: number }) => Promise<FinalExecutionOutcome>
    remove_exchange_fee_liquidity: (args: { pool_id: U64, shares: U128, min_amounts: U128[] }) => Promise<FinalExecutionOutcome>
    withdraw_owner_token: (args: { token_id: ValidAccountId, amount: U128, skip_unwrap_near?: boolean }) => Promise<FinalExecutionOutcome>

    // Storage management (payable)
    storage_deposit: (args: { account_id?: ValidAccountId, registration_only?: boolean }) => Promise<FinalExecutionOutcome>
    storage_withdraw: (args: { amount?: U128 }) => Promise<FinalExecutionOutcome>
    storage_unregister: (args: { force?: boolean }) => Promise<FinalExecutionOutcome>

    // Client echo limit methods (payable)
    extend_client_echo_token_id_whitelist: (args: { token_ids: string[] }) => Promise<FinalExecutionOutcome>
    remove_client_echo_token_id_whitelist: (args: { token_ids: string[] }) => Promise<FinalExecutionOutcome>
    extend_client_echo_sender_id_whitelist: (args: { sender_ids: string[] }) => Promise<FinalExecutionOutcome>
    remove_client_echo_sender_id_whitelist: (args: { sender_ids: string[] }) => Promise<FinalExecutionOutcome>
    extend_secure_sender_whitelist: (args: { sender_ids: string[] }) => Promise<FinalExecutionOutcome>
    remove_secure_sender_whitelist: (args: { sender_ids: string[] }) => Promise<FinalExecutionOutcome>

    // Donation methods (payable)
    donation_share: (args: { pool_id: U64, amount?: U128, unregister?: boolean }) => Promise<FinalExecutionOutcome>
    donation_token: (args: { token_id: ValidAccountId, amount?: U128, unregister?: boolean }) => Promise<FinalExecutionOutcome>

    // Lostfound methods (payable)
    claim_lostfound: (args: { token_id: ValidAccountId }) => Promise<FinalExecutionOutcome>
  }
}>
// ================================================
export const ref_mainnet_contractId_const = "v2.ref-finance.near"
export const ref_testnet_contractId_const = "ref-finance-101.testnet"