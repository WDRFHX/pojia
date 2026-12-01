export interface Topic {
	id: string;
	name: string;
	description: string;
}

export const topics: Topic[] = [
	{
		id: 'ai-systems',
		name: 'AI 系统',
		description: '大模型应用、Agent 系统与推理效率研究',
	},
	{
		id: 'data-engineering',
		name: '数据工程',
		description: '数据管道、分析平台与数据质量方法',
	},
	{
		id: 'hci',
		name: '人机交互',
		description: '交互设计、可用性研究与人因实验',
	},
];

export function getTopic(id: string): Topic | undefined {
	return topics.find((t) => t.id === id);
}

export function topicName(id: string): string {
	return getTopic(id)?.name ?? id;
}
