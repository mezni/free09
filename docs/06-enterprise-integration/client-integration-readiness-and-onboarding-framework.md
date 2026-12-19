To integrate Agent Harness into a client's enterprise ecosystem, we need more than API credentials. We need a structured set of technical, security, operational, and business inputs from the client.

I recommend establishing a formal Client Integration Readiness Assessment before starting implementation or connecting the platform to production systems.

The objective is to answer five questions:
1. What systems must Agent Harness connect to?
2. What operations are agents allowed to perform in those systems?
3. How will identities, permissions, and credentials be managed?
4. Where and how will Agent Harness run?
5. How will the client monitor, govern, and support the solution?
1. Information and access required from the client
I would organize the requirements into ten categories.
1.1 Business context and integration use cases
Before asking for technical access, we need to understand what the client wants to achieve.

Required information:
- Business domains where agents will operate.
- Business processes to automate or assist.
- Existing applications involved in those processes.
- Expected agent responsibilities.
- Operations that agents may perform.
- Operations that must remain under human control.
- Expected number of users, agents, and executions.
- Business-criticality of each use case.
Example: software engineering use case
Agent	System	Required operations
Developer Agent	GitHub	Read repository, create branch, commit code, create PR
Review Agent	GitHub	Read code, review PR, publish comments
Testing Agent	CI/CD	Trigger pipeline, retrieve test results
Documentation Agent	Confluence	Read and create documentation
We should ask the client to classify each operation:
- Read-only.
- Write.
- Administrative.
- Destructive or irreversible.
- Requires human approval.
This classification will drive the security and authorization design.
1.2 Enterprise systems inventory
We need an inventory of the systems that Agent Harness must integrate with.
Category	Examples	Information required
Identity	Microsoft Entra ID, Okta, Keycloak	OIDC/OAuth configuration
Source code	GitHub Enterprise, GitLab	API, repositories, permissions
ITSM	ServiceNow, Jira	API, projects, workflows
Collaboration	Microsoft Teams, SharePoint	API, sites, permissions
Data platforms	Snowflake, Databricks	Connectivity, access model
Databases	PostgreSQL, SQL Server, Oracle	Endpoints, access restrictions
Cloud	Azure, AWS, GCP	Subscription/account and IAM model
CI/CD	Azure DevOps, Jenkins, GitHub Actions	API and pipeline permissions
Monitoring	Datadog, Splunk, Grafana	Telemetry integration
Knowledge	Confluence, SharePoint, document repositories	Search and document access
For every system, the client should identify:
- System name and business owner.
- Technical owner.
- Environment: development, test, staging, production.
- API documentation.
- Available integration mechanism: REST, GraphQL, SDK, MCP, event or database interface.
- Authentication mechanism.
- Required permissions.
- Rate limits and usage restrictions.
- Network connectivity requirements.
- Data classification.
- Whether a sandbox is available.
Important: We should not assume that every system needs a direct integration. Start with the systems required by the first business use case.
1.3 Identity and access management
The client must explain how users and workloads are authenticated and authorized.

Required information:
- Identity provider.
- OIDC/OAuth 2.0 configuration.
- SSO requirements.
- User and group provisioning mechanism.
- Role and group structure.
- Service account or workload identity strategy.
- Token lifetime and refresh policies.
- Conditional access and MFA requirements.
- Privileged access management requirements.
We need to agree on four distinct identities:
Identity	Purpose
Human identity	Identifies the person initiating an execution
Agent identity	Identifies the logical agent performing a task
Workload identity	Identifies the platform service or worker
Connector identity	Identifies the integration when accessing an external system
A key decision is whether an operation should use:
- Delegated access: the agent acts within the permissions of the initiating user.
- Service identity: the agent acts using an approved technical identity.
- Hybrid access: the platform combines both models according to the operation.
For example, reading a user's documents may require delegated access, whereas executing an approved background process may use a dedicated service identity.

We should never place client credentials or access tokens inside agent definitions.
1.4 Network and infrastructure requirements
The client must provide the network and infrastructure information needed to establish secure connectivity.

Required information:
- Deployment target: client cloud, client data center, our cloud, or hybrid.
- Cloud provider and subscription/account.
- Network architecture.
- VPC/VNet and subnet information.
- DNS requirements.
- Firewall and proxy restrictions.
- Inbound and outbound connectivity rules.
- IP allowlisting requirements.
- Private endpoint requirements.
- TLS and certificate requirements.
- Network segmentation requirements.
- Approved regions and data residency restrictions.
We must establish connectivity to:
- Client identity provider.
- Enterprise applications.
- LLM providers or client-hosted models.
- Databases and data platforms.
- Message brokers.
- Object storage.
- Monitoring and logging services.
The client must explicitly approve the required network flows. We should not request broad network access when a limited allowlist is sufficient.
1.5 API and integration specifications
For each target system, we need a technical integration contract.
Required item	Description
API specification	OpenAPI, GraphQL schema or equivalent
Base URL	Environment-specific endpoint
Authentication	OAuth, API key, certificate, managed identity, etc.
Permissions	Required scopes and roles
Operations	Approved endpoints and actions
Rate limits	Requests per second/minute
Pagination	API pagination mechanism
Error handling	Error codes and retry rules
Idempotency	Support for safe operation retries
Webhooks	Event notification mechanisms
Versioning	API version and deprecation policy
Test environment	Sandbox or non-production endpoint
Where MCP is used, we also need:
- MCP server endpoint or deployment package.
- Supported MCP protocol version.
- Available tools and their schemas.
- Authentication and authorization model.
- Resource exposure rules.
- Server trust and ownership.
- Operational and availability expectations.
MCP is an integration protocol, not a replacement for the Harness authorization layer.
1.6 Data, knowledge and privacy requirements
Agents may access sensitive enterprise information. We need to understand the client's data governance model before enabling retrieval or tool access.

Required information:
- Data classification policy.
- Public, internal, confidential and restricted data categories.
- PII and sensitive-data definitions.
- Data ownership.
- Data residency requirements.
- Data retention and deletion policies.
- Data masking and redaction requirements.
- Approved knowledge sources.
- Data access restrictions.
- Cross-border processing restrictions.
- Backup and recovery requirements.
We should also establish which data may be sent to external LLM providers.

For each model provider, the client must approve:
- Provider and model.
- Processing region.
- Data retention policy.
- Whether prompts and responses can be used for model training.
- Contractual and privacy conditions.
- Data classification permitted for that provider.
Security rule: no production data should be sent to an LLM provider until the applicable data-processing and security requirements have been approved.
1.7 LLM and AI platform requirements
The client may already have an AI platform or approved LLM providers.

We need to know:
- Approved model providers.
- Approved models and versions.
- Azure OpenAI, OpenAI, Anthropic, AWS Bedrock or other services.
- Existing AI gateway or model proxy.
- API access mechanism.
- Model quotas and rate limits.
- Token limits.
- Regional restrictions.
- Private networking requirements.
- Content filtering requirements.
- Provider logging and retention settings.
- Existing model evaluation standards.
We should also ask whether the client expects Agent Harness to use its existing LLM Gateway or provide a separate gateway.

My recommendation is to support both through a provider abstraction, while ensuring that all model calls pass through the platform's policy, metering and observability controls.
1.8 Security, risk and compliance requirements
The client's security team must provide the policies that the platform needs to enforce.
Area	Information required
Authentication	SSO, MFA, token requirements
Authorization	RBAC, ABAC, access policies
Secrets	Approved vault and credential management
Data protection	Encryption, masking, classification
AI governance	Approved use cases and model restrictions
Guardrails	Prohibited operations and content
Human approval	Operations requiring approval
Audit	Required events and retention
Vulnerability management	Scanning and remediation standards
Compliance	Applicable contractual and regulatory obligations
Incident response	Escalation and notification procedures
We also need the client's risk classification for each agent and workflow.

For example:
- Low: read-only knowledge assistant.
- Medium: generates recommendations or drafts.
- High: modifies enterprise resources.
- Critical: performs sensitive or irreversible operations.
The classification determines the level of authorization, testing, approval and monitoring required.
1.9 Operational and non-functional requirements
The platform must fit the client's operational standards.

Required information:
- Expected concurrent executions.
- Expected executions per day.
- Average workflow duration.
- Peak workload.
- Availability target.
- Recovery Time Objective (RTO).
- Recovery Point Objective (RPO).
- Performance and latency requirements.
- Monitoring and alerting standards.
- Logging platform.
- Backup and disaster recovery requirements.
- Maintenance windows.
- Deployment and release process.
- Support model and escalation contacts.
We should also agree on:
- Who operates Agent Harness.
- Who manages connectors.
- Who approves new agents.
- Who handles production incidents.
- Who owns model configuration.
- Who reviews security events.
1.10 Development and testing access
Before production integration, the client should provide a controlled non-production environment.

Required access:
- Development or sandbox tenant.
- Test users and groups.
- Test service identities.
- Non-production API credentials.
- Test repositories, databases or sample documents.
- Test datasets.
- API documentation.
- Integration test scenarios.
- Expected outputs.
- Security test scenarios.
- Contact for integration troubleshooting.
Production access should be granted only after integration tests, security validation and operational readiness checks are completed.
2. What we need for each client system
I recommend defining a standard System Integration Profile. This avoids collecting information differently for every connector.

For example:
Field	Example
System	GitHub Enterprise
Business owner	Software Engineering
Technical owner	DevOps Team
Environment	Development
Integration type	REST API
Authentication	OAuth / App installation
Access mode	Delegated or service identity
Required operations	Repository read, PR create, PR comment
Prohibited operations	Merge, repository deletion
Data classification	Internal
Network	Private connectivity / approved egress
Rate limits	Client-defined
API documentation	OpenAPI or vendor documentation
Sandbox	Available
Approval required	PR merge
Audit requirement	All write operations
Support contact	DevOps team
The same template should be used for databases, ITSM platforms, cloud services, knowledge repositories and other systems.
3. Client responsibilities versus Agent Harness responsibilities
We need to make the ownership boundaries explicit.
Area	Client responsibility	Agent Harness responsibility
Identity	Provide IdP and identity policies	Integrate with IdP and validate identities
Authorization	Define business access rules	Enforce RBAC/ABAC and policies
Enterprise systems	Provide APIs and connectivity	Implement controlled connectors
Credentials	Provide approved credential mechanism	Store/use credentials securely through approved integrations
Network	Approve network paths and firewall rules	Document and use required paths
Data	Define classification and permitted use	Apply data access and protection controls
LLM	Approve providers and models	Route calls and enforce model policies
Guardrails	Define organizational constraints	Enforce guardrails technically
Monitoring	Provide operational standards	Expose telemetry, metrics and alerts
Audit	Define retention and audit requirements	Generate traceable audit records
Testing	Provide environments and scenarios	Execute integration and security tests
Operations	Define support and escalation	Provide operational documentation and diagnostics
This boundary is important: the client owns its enterprise systems, identities and business policies; Agent Harness provides the execution and governance mechanisms that enforce the agreed rules.
4. Integration onboarding process
I recommend a six-stage onboarding process.
#chatgpt-mermaid-_r_bcr_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-_r_bcr_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-_r_bcr_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-_r_bcr_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-_r_bcr_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bcr_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-_r_bcr_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-_r_bcr_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-_r_bcr_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-_r_bcr_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-_r_bcr_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-_r_bcr_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-_r_bcr_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-_r_bcr_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-_r_bcr_ p{margin:0;}#chatgpt-mermaid-_r_bcr_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bcr_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bcr_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bcr_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-_r_bcr_ .label text,#chatgpt-mermaid-_r_bcr_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bcr_ .node rect,#chatgpt-mermaid-_r_bcr_ .node circle,#chatgpt-mermaid-_r_bcr_ .node ellipse,#chatgpt-mermaid-_r_bcr_ .node polygon,#chatgpt-mermaid-_r_bcr_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-_r_bcr_ .rough-node .label text,#chatgpt-mermaid-_r_bcr_ .node .label text,#chatgpt-mermaid-_r_bcr_ .image-shape .label,#chatgpt-mermaid-_r_bcr_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-_r_bcr_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-_r_bcr_ .rough-node .label,#chatgpt-mermaid-_r_bcr_ .node .label,#chatgpt-mermaid-_r_bcr_ .image-shape .label,#chatgpt-mermaid-_r_bcr_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-_r_bcr_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-_r_bcr_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-_r_bcr_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-_r_bcr_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-_r_bcr_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-_r_bcr_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-_r_bcr_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-_r_bcr_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-_r_bcr_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-_r_bcr_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-_r_bcr_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bcr_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bcr_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-_r_bcr_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bcr_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-_r_bcr_ .icon-shape,#chatgpt-mermaid-_r_bcr_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-_r_bcr_ .icon-shape p,#chatgpt-mermaid-_r_bcr_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-_r_bcr_ .icon-shape .label rect,#chatgpt-mermaid-_r_bcr_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-_r_bcr_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-_r_bcr_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-_r_bcr_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-_r_bcr_ [data-look="neo"].node rect,#chatgpt-mermaid-_r_bcr_ [data-look="neo"].cluster rect,#chatgpt-mermaid-_r_bcr_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-_r_bcr_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_bcr_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-_r_bcr_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-_r_bcr_-gradient);stroke-width:1px;}#chatgpt-mermaid-_r_bcr_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_bcr_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-_r_bcr_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-_r_bcr_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_bcr_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-_r_bcr_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-_r_bcr_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_bcr_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-_r_bcr_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_bcr_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-_r_bcr_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-_r_bcr_ .node tspan[font-weight="normal"],#chatgpt-mermaid-_r_bcr_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-_r_bcr_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-_r_bcr_ .node rect,#chatgpt-mermaid-_r_bcr_ .node circle,#chatgpt-mermaid-_r_bcr_ .node ellipse,#chatgpt-mermaid-_r_bcr_ .node polygon,#chatgpt-mermaid-_r_bcr_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-_r_bcr_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-_r_bcr_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-_r_bcr_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-_r_bcr_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-_r_bcr_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}1. Discovery and Use Cases2. Architecture and SecurityAssessment3. Access and EnvironmentPreparation4. Connector Development5. Integration and SecurityTesting6. Production Readiness andGo-Live





Stage	Main activities	Exit criteria
1. Discovery	Identify use cases and target systems	Approved integration scope
2. Assessment	Security, architecture, data and network review	Approved design
3. Preparation	Identities, environments, credentials, firewall rules	Connectivity validated
4. Development	Connector configuration and implementation	Functional connectors
5. Testing	Functional, security, resilience and performance tests	Test acceptance
6. Go-live	Deployment, monitoring, support and handover	Production approval
5. Documents to request from the client
Rather than sending the client a long list of questions, I recommend requesting a structured set of documents.
#	Requested document	Expected owner	Priority
1	Business Use Cases and Requirements	Business / Product	P0
2	Enterprise Application Inventory	Enterprise Architecture	P0
3	Enterprise Architecture Overview	Enterprise Architecture	P0
4	Identity and Access Management Standards	IAM / Security	P0
5	Network and Connectivity Architecture	Infrastructure / Network	P0
6	API and Integration Documentation	Application Owners	P0
7	Security Architecture and Policies	Security	P0
8	Data Classification and Privacy Policies	Data Governance / Privacy	P0
9	AI and LLM Usage Policies	AI Governance / Security	P0
10	Infrastructure and Deployment Standards	Cloud / DevOps	P0
11	Monitoring and Logging Standards	Operations	P1
12	Backup, DR and Resilience Requirements	Infrastructure	P1
13	Test Strategy and Test Environments	QA / Application Owners	P0
14	Operational Support Model	IT Operations	P1
P0 documents are required before the corresponding integration can be approved. P1 documents can be completed during detailed design, provided they do not block a production-readiness decision.
6. The minimum information needed to start
We do not need all enterprise information before beginning the first integration.

For an initial MVP, I would request only:
Minimum client onboarding package
- [ ] One approved business use case.
- [ ] One target enterprise system.
- [ ] One technical owner for that system.
- [ ] API documentation and supported operations.
- [ ] Non-production environment.
- [ ] Authentication and authorization mechanism.
- [ ] Test identity and restricted credentials.
- [ ] Network connectivity approval.
- [ ] Data classification and LLM usage approval.
- [ ] Security restrictions and prohibited operations.
- [ ] Expected integration test scenarios.
- [ ] Business and technical acceptance criteria.

For example, we could start with GitHub Enterprise:
- Read repository information.
- Read pull requests.
- Create a pull request.
- Publish review comments.
- Require human approval before merging.
This single integration would validate a significant part of the platform: identity, authorization, agent execution, tool gateway, audit, tracing, approval and cost attribution.
7. How I recommend productizing client integration
This is an important architectural consideration: client integration should be a repeatable onboarding capability of Agent Harness, not a collection of one-off implementation projects.

I would introduce a dedicated domain called Enterprise Integration Management.
Enterprise Integration Management

A platform capability responsible for managing the client ecosystem and its connections.
1. Client Environment Registry

Tenants, environments, deployment profiles, regions and configuration.

2. Enterprise System Registry

Registered systems, owners, endpoints, capabilities and integration metadata.

3. Connector Management

Connector catalog, configuration, versions, health and lifecycle.

4. Credential and Identity Management

Vault references, workload identities, delegated authorization and rotation.

5. Integration Policy Management

Allowed operations, data restrictions, scopes, quotas and approvals.

6. Integration Monitoring

Connectivity tests, health checks, failures, latency and audit events.


The corresponding architecture could look like this:
#chatgpt-mermaid-_r_bef_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-_r_bef_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-_r_bef_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-_r_bef_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-_r_bef_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bef_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-_r_bef_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-_r_bef_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-_r_bef_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-_r_bef_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-_r_bef_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-_r_bef_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-_r_bef_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-_r_bef_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-_r_bef_ p{margin:0;}#chatgpt-mermaid-_r_bef_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bef_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bef_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bef_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-_r_bef_ .label text,#chatgpt-mermaid-_r_bef_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bef_ .node rect,#chatgpt-mermaid-_r_bef_ .node circle,#chatgpt-mermaid-_r_bef_ .node ellipse,#chatgpt-mermaid-_r_bef_ .node polygon,#chatgpt-mermaid-_r_bef_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-_r_bef_ .rough-node .label text,#chatgpt-mermaid-_r_bef_ .node .label text,#chatgpt-mermaid-_r_bef_ .image-shape .label,#chatgpt-mermaid-_r_bef_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-_r_bef_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-_r_bef_ .rough-node .label,#chatgpt-mermaid-_r_bef_ .node .label,#chatgpt-mermaid-_r_bef_ .image-shape .label,#chatgpt-mermaid-_r_bef_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-_r_bef_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-_r_bef_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-_r_bef_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-_r_bef_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-_r_bef_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-_r_bef_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-_r_bef_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-_r_bef_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-_r_bef_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-_r_bef_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-_r_bef_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bef_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bef_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-_r_bef_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-_r_bef_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-_r_bef_ .icon-shape,#chatgpt-mermaid-_r_bef_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-_r_bef_ .icon-shape p,#chatgpt-mermaid-_r_bef_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-_r_bef_ .icon-shape .label rect,#chatgpt-mermaid-_r_bef_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-_r_bef_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-_r_bef_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-_r_bef_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-_r_bef_ [data-look="neo"].node rect,#chatgpt-mermaid-_r_bef_ [data-look="neo"].cluster rect,#chatgpt-mermaid-_r_bef_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-_r_bef_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_bef_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-_r_bef_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-_r_bef_-gradient);stroke-width:1px;}#chatgpt-mermaid-_r_bef_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_bef_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-_r_bef_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-_r_bef_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_bef_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-_r_bef_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-_r_bef_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_bef_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-_r_bef_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_bef_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-_r_bef_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-_r_bef_ .node tspan[font-weight="normal"],#chatgpt-mermaid-_r_bef_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-_r_bef_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-_r_bef_ .node rect,#chatgpt-mermaid-_r_bef_ .node circle,#chatgpt-mermaid-_r_bef_ .node ellipse,#chatgpt-mermaid-_r_bef_ .node polygon,#chatgpt-mermaid-_r_bef_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-_r_bef_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-_r_bef_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-_r_bef_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-_r_bef_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-_r_bef_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Agent HarnessClient Enterprise EcosystemAdministration UIControl PlaneIAM and Policy EngineEnterprise System RegistryConnector ManagementTool Execution GatewayCredential BrokerAudit and ObservabilityAgent RuntimeIdentity ProviderEnterprise ApplicationsDatabases and Data PlatformsApproved LLM ProvidersEnterprise Secrets Vault





The actual deployment may place some connector components inside the client's network, particularly when private systems cannot be accessed from the platform environment.
8. Additional architecture decision: where does the integration layer run?
We should support three deployment patterns.
Pattern	Description	Suitable when
Centralized	Agent Harness and connectors run in one approved environment	Client permits centralized connectivity
Client-hosted	Platform and integration services run inside the client's environment	Strict infrastructure and data control
Hybrid	Control Plane is centralized; integration workers run inside client networks	Private enterprise systems and restricted network access
Recommended architecture
 Design the Integration Layer so it can support the hybrid pattern without requiring a redesign of the Agent Runtime.

This gives us flexibility across enterprise clients.
9. Final recommendation
I would formalize this as a new project document:

docs/06-enterprise-integration/client-integration-readiness-and-onboarding-framework.md

It should become the reference document used by the delivery team whenever a new client is onboarded.

It should contain:
1. Client discovery questionnaire.
2. Enterprise system inventory template.
3. System Integration Profile template.
4. Identity and access requirements.
5. Network connectivity requirements.
6. Data and AI governance requirements.
7. Client-versus-platform responsibility matrix.
8. Integration onboarding process.
9. Integration acceptance criteria.
10. Production readiness checklist.
