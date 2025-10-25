import { NextApiRequest, NextApiResponse } from "next";
import { 
  TokenMintTransaction,
  TransferTransaction,
  Client,
  PrivateKey
} from "@hashgraph/sdk";

class HederaAgent {
  private client: Client;
  private operatorId: string;
  private operatorKey: PrivateKey;

  constructor({ operatorId, operatorKey }: { operatorId: string, operatorKey: string }) {
    this.operatorId = operatorId;
    this.operatorKey = PrivateKey.fromString(operatorKey);
    this.client = Client.forTestnet().setOperator(operatorId, this.operatorKey);
  }

  async mintToken(tokenId: string, amount: number) {
    const transaction = await new TokenMintTransaction()
      .setTokenId(tokenId)
      .setAmount(amount)
      .execute(this.client);
    return transaction.getReceipt(this.client);
  }

  async transferToken(tokenId: string, fromId: string, toId: string, amount: number) {
    const transaction = await new TransferTransaction()
      .addTokenTransfer(tokenId, fromId, -amount)
      .addTokenTransfer(tokenId, toId, amount)
      .execute(this.client);
    return transaction.getReceipt(this.client);
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { walletId, amount } = req.body;

    const agent = new HederaAgent({
      operatorId: process.env.HEDERA_ACCOUNT_ID!,
      operatorKey: process.env.HEDERA_PRIVATE_KEY!,
    });

    const tokenId = process.env.AGRO_TOKEN_ID!;
    const result = await agent.mintToken(tokenId, amount);

    await agent.transferToken(tokenId, process.env.HEDERA_ACCOUNT_ID!, walletId, amount);

    res.status(200).json({ message: "Tokens minted and sent successfully", tx: result });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
}
