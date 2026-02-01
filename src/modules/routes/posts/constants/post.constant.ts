/* Inbounds */
export const CREATE_POST_INBOUND_PORT = Symbol("CreatePostInboundPort");
export const FIND_POST_INBOUND_PORT = Symbol("FindPostInboundPort");
export const UPDATE_POST_INBOUND_PORT = Symbol("UpdatePostInboundPort");
export const DELETE_POST_INBOUND_PORT = Symbol("DeletePostInboundPort");

/* Outbounds */
export const CREATE_POST_OUTBOUND_PORT = Symbol("CreatePostOutboundPort");
export const FIND_POST_OUTBOUND_PORT = Symbol("FindPostOutboundPort");
export const UPDATE_POST_OUTBOUND_PORT = Symbol("UpdatePostOutboundPort");
export const DELETE_POST_OUTBOUND_PORT = Symbol("DeletePostOutboundPort");

/* Respone Code Prefix */
export const POST_RESPONSE_CODE_PREFIX = "POST" as const;
